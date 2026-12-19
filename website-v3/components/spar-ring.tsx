"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { Copy } from "@/content/copy";
import { bodyState, drawBody, type Stance } from "@/lib/body";
import { decodeFighter, specOf } from "@/lib/fighter-code";
import {
  levels, maxStamina, newBout, newMind, rules, step, think,
  type Bout, type Fighter, type Input, type Level, type Mind, type Moment, type Spec,
} from "@/lib/spar";
import { FighterFigure } from "./fighter-figure";
import { useHashValue } from "./share";

type Named = { slug: string; name: string; spec: Spec };
type Props = { fighters: Named[]; ring: string; text: Copy["ring"] };
type Phase = "ready" | "fighting" | "paused" | "over";
type View = { bout: Bout; warning: boolean; moment: (Moment & { at: number }) | null };
type Hold = "left" | "right" | "block";
type Press = NonNullable<Input["press"]>;

const STEP = 1 / 120;
const snapshot = (bout: Bout): Bout => ({ ...bout, fighters: [{ ...bout.fighters[0] }, { ...bout.fighters[1] }] });

const holdKeys: Record<string, Hold> = { KeyA: "left", ArrowLeft: "left", KeyD: "right", ArrowRight: "right", KeyI: "block" };
const pressKeys: Record<string, Press> = { KeyJ: "light", KeyK: "heavy", KeyL: "special", Space: "dodge" };

/** Where every limb is right now: between the guard and the strike, following the swing. */
function limbs(f: Fighter, side: 0 | 1, warning: boolean): number[] {
  const { body } = f.spec;
  const pose = (stance: Stance) => bodyState(body, stance);
  const mix = (a: number[], b: number[], part: number) => a.map((value, i) => value + (b[i]! - value) * part);
  let state = pose("guard");
  if (f.swing) {
    const { seconds } = rules.moves[f.swing.move];
    const at = f.swing.t / seconds;
    const strike = pose("strike");
    if (f.swing.move !== "light") strike[4] = 24;
    if (at < rules.opens) state = mix(pose("windup"), strike, (at / rules.opens) ** 2);
    else if (at <= rules.closes) state = strike;
    else state = mix(strike, state, Math.min(1, (f.swing.t - seconds * rules.closes) / (seconds * (1 - rules.closes) + rules.recovery)));
  } else if (f.blockFrom !== null) state = pose("block");
  else if (warning) state = pose("windup");
  if (f.hurt > 0 && !f.swing) state[4] = -16 * Math.min(1, f.hurt / 0.2);
  // Fighters always face each other here, so the stance only mirrors in the explorer.
  state[3] = side === 0 ? 1 : -1;
  return state;
}

export function SparRing({ fighters, ring, text }: Props) {
  const code = useHashValue("me");
  const own = decodeFighter(code);
  const roster = own ? [{ slug: "own", name: text.own, spec: specOf(own) }, ...fighters] : fighters;
  const [pick, setPick] = useState<string | null>(null);
  const [rivalPick, setRivalPick] = useState(fighters[1]!.slug);
  const me = roster.find((item) => item.slug === pick) ?? roster[0]!;
  const rival = fighters.find((item) => item.slug === rivalPick)!;
  const [level, setLevel] = useState<Level>("learn");
  const [speed, setSpeed] = useState(1);
  const [phase, setPhase] = useState<Phase>("ready");
  const [view, setView] = useState<View | null>(null);

  const stage = useRef<HTMLDivElement>(null);
  const live = useRef<{ bout: Bout; mind: Mind } | null>(null);
  const held = useRef(new Set<Hold>());
  const pressed = useRef<Press | null>(null);

  useEffect(() => {
    if (phase !== "fighting" || !live.current) return;
    const { bout, mind } = live.current;
    let last = performance.now();
    let spare = 0;
    let moment: View["moment"] = null;
    let frame = requestAnimationFrame(function tick(now) {
      spare += Math.min(0.06, Math.max(0, now - last) / 1000) * speed;
      last = now;
      for (; spare >= STEP && bout.winner === null; spare -= STEP) {
        const walk = (Number(held.current.has("right")) - Number(held.current.has("left"))) as Input["walk"];
        const mine: Input = { walk, block: held.current.has("block"), press: pressed.current };
        pressed.current = null;
        const theirs = think(mind, bout, 1, STEP, Math.random, level);
        for (const item of step(bout, [mine, theirs], STEP, Math.random)) moment = { ...item, at: bout.time };
      }
      setView({ bout: snapshot(bout), warning: mind.tell !== null, moment });
      if (bout.winner === null) frame = requestAnimationFrame(tick);
      else setPhase("over");
    });
    const hide = () => {
      if (document.hidden) setPhase("paused");
    };
    document.addEventListener("visibilitychange", hide);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", hide);
    };
  }, [phase, speed, level]);

  const release = () => {
    held.current.clear();
    pressed.current = null;
  };
  const start = () => {
    const bout = newBout(me.spec, rival.spec);
    live.current = { bout, mind: newMind() };
    release();
    setView({ bout: snapshot(bout), warning: false, moment: null });
    setPhase("fighting");
    stage.current?.focus({ preventScroll: true });
  };
  const toggle = () => {
    release();
    setPhase(phase === "fighting" ? "paused" : "fighting");
  };
  /** Choosing anything new ends the current bout. */
  const choose = (set: () => void) => {
    set();
    live.current = null;
    setView(null);
    setPhase("ready");
  };

  // Keys work only while the ring itself has focus, so they never surprise anyone elsewhere.
  const onKey = (event: KeyboardEvent, down: boolean) => {
    if (event.target !== stage.current || event.ctrlKey || event.metaKey || event.altKey) return;
    if (down && event.code === "KeyP" && (phase === "fighting" || phase === "paused")) return toggle();
    const hold = holdKeys[event.code];
    const press = pressKeys[event.code];
    if ((!hold && !press) || phase !== "fighting") return;
    event.preventDefault();
    if (hold) held.current[down ? "add" : "delete"](hold);
    else if (press && down && !event.repeat) pressed.current = press;
  };
  const hold = (key: Hold) => ({
    onPointerDown: (event: PointerEvent<HTMLButtonElement>) => {
      event.currentTarget.setPointerCapture(event.pointerId);
      held.current.add(key);
    },
    onPointerUp: () => held.current.delete(key),
    onPointerCancel: () => held.current.delete(key),
    // A keyboard or a screen reader sends only a click: keep it down for a moment.
    onClick: (event: { detail: number }) => {
      if (event.detail) return;
      held.current.add(key);
      setTimeout(() => held.current.delete(key), 350);
    },
  });
  const tap = (key: Press) => ({
    onPointerDown: () => {
      pressed.current = key;
    },
    onClick: (event: { detail: number }) => {
      if (!event.detail) pressed.current = key;
    },
  });

  const bout = view?.bout ?? newBout(me.spec, rival.spec);
  const names = [me.name, rival.name] as const;
  const [left, right] = bout.fighters;
  const fresh = view?.moment && bout.time - view.moment.at < 0.9 ? view.moment : null;
  const result =
    phase !== "over" ? "" : bout.winner === "draw" ? text.draw : bout.winner === 0 ? text.won : text.lost;
  const bar = (label: string, value: number, max: number, kind: string) => (
    <div className={`spar-bar spar-${kind}`}>
      <span>{label}</span>
      <b>
        <i style={{ scale: `${Math.max(0, value / max)} 1` }} />
      </b>
    </div>
  );

  return (
    <div className="spar">
      <div className="spar-setup">
        <label>
          {text.you}
          <select value={me.slug} onChange={(event) => choose(() => setPick(event.target.value))}>
            {roster.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          {text.rival}
          <select value={rival.slug} onChange={(event) => choose(() => setRivalPick(event.target.value))}>
            {fighters.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <div className="chips" role="group" aria-label={text.level}>
          {(Object.keys(levels) as Level[]).map((item) => (
            <button key={item} type="button" aria-pressed={item === level} onClick={() => choose(() => setLevel(item))}>
              {text.levels[item]}
            </button>
          ))}
        </div>
        <div className="chips" role="group" aria-label={text.speed}>
          {([0.6, 1] as const).map((item) => (
            <button key={item} type="button" aria-pressed={item === speed} onClick={() => setSpeed(item)}>
              {item === 1 ? text.fullSpeed : text.slow}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={stage}
        className="spar-stage"
        role="application"
        aria-label={text.stage}
        aria-describedby="spar-keys"
        tabIndex={0}
        onKeyDown={(event) => onKey(event, true)}
        onKeyUp={(event) => onKey(event, false)}
        onBlur={release}
      >
        <div className="spar-hud" aria-hidden="true">
          {bout.fighters.map((f, side) => (
            <div key={side}>
              <strong>{names[side]}</strong>
              {bar(text.health, f.health, f.spec.health, "health")}
              {bar(text.breath, f.stamina, maxStamina(f), "breath")}
              {bar(text.special, f.meter, rules.meter, f.meter >= rules.meter ? "full" : "special")}
            </div>
          ))}
          <time>{Math.ceil(rules.round - bout.time)}</time>
        </div>
        <svg viewBox="-300 -212 600 250" aria-hidden="true">
          <path className="spar-ring" d={ring} />
          {([left, right] as const).map((f, i) => {
            const side = i as 0 | 1;
            const warning = side === 1 && Boolean(view?.warning);
            return (
              <g key={side} transform={`translate(${f.x.toFixed(1)} 0)`}>
                {warning && <path className="spar-warning" d="M-16-206 0-190 16-206" />}
                <FighterFigure figure={drawBody(limbs(f, side, warning))} cloth={f.spec.cloth} />
              </g>
            );
          })}
          {fresh && (
            <text className="spar-moment" data-kind={fresh.kind} x={(fresh.by === 0 ? left : right).x} y="-212" textAnchor="middle">
              {text.moments[fresh.kind]}
            </text>
          )}
        </svg>
        {phase !== "fighting" && (
          <div className="spar-cover">
            {phase === "over" && (
              <>
                <h3>{result}</h3>
                <p>
                  {text.hits}: {left.tally.hits}. {text.perfect}: {left.tally.perfect}. {text.best}: {left.tally.best}.
                </p>
              </>
            )}
            <button type="button" className="button" onClick={phase === "paused" ? toggle : start}>
              {phase === "paused" ? text.resume : phase === "over" ? text.again : text.start}
            </button>
          </div>
        )}
      </div>

      {/* Pressing a button must not take focus from the ring: losing focus lets go of everything held. */}
      <div
        className="spar-pad"
        role="group"
        aria-label={text.pad}
        onMouseDown={(event) => event.preventDefault()}
        onContextMenu={(event) => event.preventDefault()}
      >
        <button type="button" aria-label={text.left} {...hold("left")}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 4 7 12 15 20" />
          </svg>
        </button>
        <button type="button" aria-label={text.right} {...hold("right")}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 4 17 12 9 20" />
          </svg>
        </button>
        <button type="button" {...hold("block")}>
          {text.guard}
        </button>
        <button type="button" {...tap("dodge")}>
          {text.dodge}
        </button>
        <button type="button" {...tap("light")}>
          {text.light}
        </button>
        <button type="button" {...tap("heavy")}>
          {text.heavy}
        </button>
        <button type="button" data-ready={left.meter >= rules.meter} {...tap("special")}>
          {text.special}
        </button>
        <button type="button" disabled={phase !== "fighting"} onClick={toggle}>
          {text.pause}
        </button>
      </div>
      <p id="spar-keys" className="quiet">
        {text.keys}
      </p>
      <p className="sr-only" role="status">
        {result && `${result} ${text.hits}: ${left.tally.hits}.`}
      </p>
    </div>
  );
}
