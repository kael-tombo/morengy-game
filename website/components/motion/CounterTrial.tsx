"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale } from "@/lib/i18n";
import { Button } from "@/components/ui/Button";
import { judgeCounter, WINDUP_MS, type Verdict } from "@/domain/counter";
import type { LocalizedContent } from "@/types";
import { Duel } from "./Duel";
import type { Actor } from "./poses";

const ROUNDS = 5;
type Phase = "ready" | "watch" | "windup" | Verdict | "done";

const SCENES: Record<Phase, { a: Actor["pose"]; b: Actor["pose"]; ax: number; bx: number; impact?: number }> = {
  ready: { a: "observe", b: "observe", ax: 290, bx: 520 },
  watch: { a: "guard", b: "guard", ax: 330, bx: 500 },
  windup: { a: "guard", b: "windup", ax: 330, bx: 500 },
  countered: { a: "punch", b: "hit", ax: 368, bx: 496, impact: 496 },
  early: { a: "breathe", b: "guard", ax: 318, bx: 505 },
  late: { a: "hit", b: "punch", ax: 322, bx: 476, impact: 346 },
  done: { a: "breathe", b: "breathe", ax: 270, bx: 540 },
};

const SAY: Record<Exclude<Phase, "done">, LocalizedContent> = {
  ready: {
    en: "Watch the gold fighter. When the fist draws back, counter.",
    fr: "Regardez le combattant doré. Quand son poing recule, contrez.",
  },
  watch: { en: "Wait…", fr: "Attendez…" },
  windup: { en: "Now!", fr: "Maintenant !" },
  countered: { en: "Countered. You read it.", fr: "Contré. Vous l'avez lu." },
  early: { en: "Too early. You spent your breath on nothing.", fr: "Trop tôt. Du souffle dépensé pour rien." },
  late: { en: "Too late. The strike landed.", fr: "Trop tard. Le coup a porté." },
};

/** A small timing exercise: observe, then counter. */
export function CounterTrial() {
  const { tx } = useLocale();
  const [phase, setPhase] = useState<Phase>("ready");
  const [results, setResults] = useState<Verdict[]>([]);
  const [slow, setSlow] = useState(false);
  const [beat, setBeat] = useState(0);
  const windupAt = useRef(0);
  const windup = slow ? WINDUP_MS * 2 : WINDUP_MS;
  const active = phase === "watch" || phase === "windup";

  const settle = useCallback((verdict: Verdict) => {
    setResults((r) => [...r, verdict]);
    setPhase(verdict);
    setBeat((n) => n + 1);
  }, []);

  useEffect(() => {
    let wait: number;
    let next: () => void;
    if (phase === "watch") {
      wait = 900 + Math.random() * 1700;
      next = () => {
        windupAt.current = performance.now();
        setPhase("windup");
      };
    } else if (phase === "windup") {
      wait = windup;
      next = () => settle("late");
    } else if (phase === "countered" || phase === "early" || phase === "late") {
      wait = 1500;
      next = () => setPhase(results.length >= ROUNDS ? "done" : "watch");
    } else {
      return;
    }
    const timer = setTimeout(next, wait);
    return () => clearTimeout(timer);
  }, [phase, windup, results.length, settle]);

  const start = () => {
    setResults([]);
    setPhase("watch");
  };

  const press = () => {
    if (phase === "ready" || phase === "done") start();
    else if (phase === "watch") settle("early");
    else if (phase === "windup") settle(judgeCounter(performance.now() - windupAt.current, windup));
  };

  const scene = SCENES[phase];
  const landed = results.filter((r) => r === "countered").length;
  const missed = results.length - landed;
  const message =
    phase === "done"
      ? tx({
          en: `${landed} of ${ROUNDS} countered.`,
          fr: `${landed} contre${landed > 1 ? "s" : ""} sur ${ROUNDS}.`,
        })
      : tx(SAY[phase]);

  return (
    <div>
      <Duel
        a={{ pose: scene.a, x: scene.ax, breath: Math.max(0.15, 1 - missed * 0.17) }}
        b={{ pose: scene.b, x: scene.bx, breath: Math.max(0.15, 1 - landed * 0.17) }}
        beat={beat}
        impact={scene.impact}
        speed={phase === "windup" ? 180 : phase === "countered" || phase === "late" ? 130 : 420}
        breathLabels={[
          tx({ en: "Your breath", fr: "Votre souffle" }),
          tx({ en: "Their breath", fr: "Son souffle" }),
        ]}
        label={tx({
          en: "You are the ivory figure on the left, facing a gold figure",
          fr: "Vous êtes la silhouette ivoire à gauche, face à une silhouette dorée",
        })}
      />
      <p
        role="status"
        className={`mt-4 min-h-[6rem] font-display text-xl sm:min-h-[3.5rem] sm:text-2xl uppercase leading-snug ${
          phase === "windup" ? "text-brand-gold" : "text-brand-ivory"
        }`}
      >
        {message}
      </p>
      <ol className="mb-5 flex gap-2" aria-label={tx({ en: "Results", fr: "Résultats" })}>
        {Array.from({ length: ROUNDS }, (_, i) => (
          <li
            key={i}
            className={`h-3 w-8 border ${
              results[i] === "countered"
                ? "border-brand-gold bg-brand-gold"
                : results[i]
                  ? "border-brand-red-earth bg-brand-red-earth"
                  : "border-brand-stone"
            }`}
          >
            <span className="sr-only">{results[i] ? tx(SAY[results[i]]) : "–"}</span>
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        {/* Reacts on press, not on release: a click would add a delay. */}
        <Button
          className="min-w-[10rem] touch-manipulation select-none"
          onPointerDown={(e) => e.button === 0 && press()}
          onKeyDown={(e) => {
            if (e.key !== " " && e.key !== "Enter") return;
            e.preventDefault();
            if (!e.repeat) press();
          }}
          onKeyUp={(e) => e.key === " " && e.preventDefault()}
          // Assistive technology may send a click without a pointer.
          onClick={(e) => e.detail === 0 && press()}
        >
          {active || SAY_RESULT.has(phase)
            ? tx({ en: "Counter", fr: "Contrer" })
            : phase === "done"
              ? tx({ en: "Again", fr: "Encore" })
              : tx({ en: "Start", fr: "Commencer" })}
        </Button>
        <label className="inline-flex min-h-[44px] items-center gap-3 text-brand-ivory/85">
          <input
            type="checkbox"
            checked={slow}
            onChange={(e) => setSlow(e.target.checked)}
            className="h-5 w-5 accent-brand-gold"
          />
          {tx({ en: "Slower strikes", fr: "Coups plus lents" })}
        </label>
      </div>
    </div>
  );
}

const SAY_RESULT = new Set<Phase>(["countered", "early", "late"]);
