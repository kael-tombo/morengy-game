"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { bodyState, drawBody, poses, type Body, type Pose } from "@/lib/body";
import { FighterFigure, FighterOutline } from "./fighter-figure";
import { StatBars, type Stat } from "./stat-bars";

export type LabFighter = {
  slug: string;
  name: string;
  style: string;
  line: string;
  link: string;
  body: Body;
  cloth: string;
  facts: { label: string; value: string }[];
  stats: Stat[];
  /** The measurements in words, for people who cannot see the drawing. */
  alt: string;
  heightText: string;
  reachText: string;
};

type Props = {
  fighters: LabFighter[];
  ring: string;
  labels: {
    choose: string;
    pose: string;
    poses: Record<Pose, string>;
    compare: string;
    nobody: string;
    profile: string;
    unset: string;
    outline: string;
  };
};

/** Moves a list of numbers towards its target. Jumps there when motion is not wanted. */
function useGlide(target: number[], duration = 560) {
  const [value, setValue] = useState(target);
  const current = useRef(target);
  const goalKey = target.join();
  useEffect(() => {
    const start = current.current;
    if (start.join() === goalKey) return;
    const goal = goalKey.split(",").map(Number);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const begun = performance.now();
    let frame = requestAnimationFrame(function move(now) {
      const progress = still ? 1 : Math.min(1, Math.max(0, (now - begun) / duration));
      const eased = 1 - (1 - progress) ** 3;
      current.current = goal.map((end, i) => start[i]! + (end - start[i]!) * eased);
      setValue(current.current);
      if (progress < 1) frame = requestAnimationFrame(move);
    });
    return () => cancelAnimationFrame(frame);
  }, [goalKey, duration]);
  return value;
}

export function FighterLab({ fighters, ring, labels }: Props) {
  const [chosen, setChosen] = useState(0);
  const [pose, setPose] = useState<Pose>("measure");
  const [against, setAgainst] = useState("");
  const fighter = fighters[chosen]!;
  const rival = fighters.find((item) => item.slug === against && item !== fighter);
  const figure = drawBody(useGlide(bodyState(fighter.body, pose)));
  // The outline faces the same way as the fighter, so only the sizes differ.
  const ghost = rival && drawBody(bodyState({ ...rival.body, southpaw: fighter.body.southpaw }, pose));
  const top = -figure.height;
  const half = (figure.reach / 2).toFixed(1);

  return (
    <div className="lab">
      <div className="lab-choose" role="group" aria-label={labels.choose}>
        {fighters.map((item, index) => (
          <button key={item.slug} type="button" aria-pressed={index === chosen} onClick={() => setChosen(index)}>
            <strong>{item.name}</strong>
            <span>{item.style}</span>
          </button>
        ))}
      </div>

      <div className="lab-stage">
        <svg viewBox="-130 -200 260 242" role="img" aria-label={rival ? `${fighter.alt} ${rival.alt}` : fighter.alt}>
          <path className="lab-ring" d={ring} />
          <FighterFigure figure={figure} cloth={fighter.cloth} />
          {ghost && <FighterOutline figure={ghost} />}
          <g className="lab-measure">
            <path d={`M-118 0V${top.toFixed(1)}M-122 0h8M-122 ${top.toFixed(1)}h8`} />
            <text x="-110" y={(top + 4).toFixed(1)}>
              {fighter.heightText}
            </text>
          </g>
          <g className="lab-measure lab-reach" data-on={pose === "measure"}>
            <path d={`M-${half} 24H${half}M-${half} 20v8M${half} 20v8`} />
            <text x="0" y="39" textAnchor="middle">
              {fighter.reachText}
            </text>
          </g>
        </svg>
        <div className="lab-tools">
          <div className="chips" role="group" aria-label={labels.pose}>
            {poses.map((item) => (
              <button key={item} type="button" aria-pressed={item === pose} onClick={() => setPose(item)}>
                {labels.poses[item]}
              </button>
            ))}
          </div>
          <label>
            {labels.compare}
            <select value={rival ? against : ""} onChange={(event) => setAgainst(event.target.value)}>
              <option value="">{labels.nobody}</option>
              {fighters
                .filter((item) => item !== fighter)
                .map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.name}
                  </option>
                ))}
            </select>
          </label>
        </div>
      </div>

      <div className="lab-data">
        <h3>{fighter.name}</h3>
        <p>{fighter.line}</p>
        {rival && (
          <p className="lab-key">
            {labels.outline} {rival.name}
          </p>
        )}
        <dl className="lab-facts">
          {fighter.facts.map((fact, i) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>
                {fact.value}
                {rival && <span>{rival.facts[i]!.value}</span>}
              </dd>
            </div>
          ))}
        </dl>
        <StatBars stats={fighter.stats} rival={rival?.stats} unset={labels.unset} />
        <p>
          <Link className="text-link" href={fighter.link}>
            {labels.profile}
          </Link>
        </p>
      </div>
    </div>
  );
}
