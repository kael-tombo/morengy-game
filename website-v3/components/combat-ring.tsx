"use client";

import { useEffect, useState } from "react";

type Phase = { id: string; name: string; text: string; you: [number, number]; rival: [number, number] };
type Props = { phases: Phase[]; ring: string; labels: Record<"you" | "rival" | "ringAlt" | "play" | "stop", string> };

/** All six texts are always visible. Choosing one only moves the two fighters in the ring. */
export function CombatRing({ phases, ring, labels }: Props) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const phase = phases[active]!;

  // One turn through the six moments, then it rests.
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (active < phases.length - 1) setActive(active + 1);
      else setPlaying(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, [playing, active, phases.length]);

  const [dx, dy] = [phase.rival[0] - phase.you[0], phase.rival[1] - phase.you[1]];
  // Feet are drawn pointing up, so add a quarter turn to face the other fighter.
  const facing = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
  const fighter = (who: "you" | "rival") => {
    const [x, y] = phase[who];
    return (
      <span className={`fighter fighter-${who}`} style={{ left: `${x}%`, top: `${y}%` }}>
        <svg viewBox="-20 -20 40 40" style={{ rotate: `${who === "you" ? facing : facing + 180}deg` }} aria-hidden="true">
          <path d="M-13-3C-14-12-4-14-2-6-1 0-4 3-5 5-9 7-12 3-13-3Z" />
          <ellipse cx="-7.5" cy="11" rx="3.6" ry="4.6" />
          <path d="M13 1C14-8 4-10 2-2 1 4 4 7 5 9 9 11 12 7 13 1Z" />
          <ellipse cx="7.5" cy="15" rx="3.6" ry="4.6" />
        </svg>
        <span>{labels[who]}</span>
      </span>
    );
  };

  return (
    <div className="combat">
      <div className="combat-stage">
        <div className="combat-ring" role="img" aria-label={labels.ringAlt}>
          <svg viewBox="0 0 400 400" aria-hidden="true">
            <path d={ring} />
            <path className="combat-progress" pathLength={6} strokeDasharray={`${active + 1} 6`} d={ring} />
          </svg>
          {fighter("you")}
          {fighter("rival")}
        </div>
        <button
          type="button"
          className="button"
          onClick={() => {
            if (!playing) setActive(0);
            setPlaying(!playing);
          }}
        >
          {playing ? labels.stop : labels.play}
        </button>
      </div>
      <ol className="combat-phases">
        {phases.map((item, index) => (
          <li key={item.id}>
            <button
              type="button"
              aria-pressed={index === active}
              onClick={() => {
                setPlaying(false);
                setActive(index);
              }}
            >
              {item.name}
            </button>
            <p>{item.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
