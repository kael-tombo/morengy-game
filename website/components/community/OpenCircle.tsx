"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/lib/i18n";
import { Figure, useFigures, type Placed } from "@/components/motion/Figures";
import { useInView, useReducedMotion } from "@/components/motion/useMotion";

const FLOOR = 322;
const X = [205, 335, 465, 595];

const CROWD = Array.from({ length: 23 }, (_, i) => {
  const angle = Math.PI * (1.05 + (0.9 * i) / 22);
  return {
    x: Math.round(400 + Math.cos(angle) * 355),
    y: Math.round(FLOOR - 56 + Math.sin(angle) * 64 + (i % 3) * 5),
    size: 13 + (i % 4),
  };
});

/**
 * Four places in the circle, one for each group the project needs. They are
 * called once in turn; after that the visitor points at them.
 */
export function OpenCircle({
  names,
  active,
  onActive,
}: {
  names: string[];
  active: number | null;
  onActive: (index: number) => void;
}) {
  const { tx } = useLocale();
  const svg = useRef<SVGSVGElement>(null);
  const inView = useInView(svg, 0.5);
  const reduced = useReducedMotion();
  const [called, setCalled] = useState(0);

  useEffect(() => {
    if (!inView || called >= names.length) return;
    if (reduced) return setCalled(names.length);
    const timer = setTimeout(() => setCalled((n) => n + 1), 550);
    return () => clearTimeout(timer);
  }, [inView, reduced, called, names.length]);

  const lead = active ?? (called > 0 && called < names.length ? called - 1 : null);
  const actors: Placed[] = X.map((x, i) => ({
    x,
    breath: 1,
    flip: i > 1,
    pose: i === lead ? "carry" : i < called ? "observe" : "stand",
  }));
  useFigures(svg, actors, { floor: FLOOR, speed: 450, idle: false });

  return (
    <div aria-hidden>
      <svg ref={svg} viewBox="0 50 800 330" className="h-auto w-full">
        {CROWD.map(({ x, y, size }, i) => (
          <g key={x} fill={i % 2 ? "#1B221E" : "#222A25"}>
            <circle cx={x} cy={y - size * 2.6} r={size} />
            <path
              d={`M${x - size * 1.7} ${y + size * 2}Q${x - size * 1.5} ${y - size * 1.5} ${x} ${y - size * 1.5}T${x + size * 1.7} ${y + size * 2}Z`}
            />
          </g>
        ))}
        <ellipse cx={400} cy={FLOOR} rx={365} ry={50} fill="#3A211A" stroke="#A74632" strokeWidth={4} />
        {actors.map((actor, i) => (
          <g key={i} onClick={() => onActive(i)} onMouseEnter={() => onActive(i)} className="cursor-pointer">
            <rect x={X[i] - 62} y={70} width={124} height={270} fill="transparent" />
            <Figure
              id={i}
              actor={actor}
              floor={FLOOR}
              colour={i === lead ? "#C09B55" : i < called ? "#E9DFCA" : "#4A524C"}
            />
          </g>
        ))}
      </svg>
      <p className="mt-2 min-h-[2rem] text-center font-display text-xl uppercase text-brand-gold md:text-2xl">
        {lead !== null ? names[lead] : tx({ en: "There is room in the circle", fr: "Il y a de la place dans le cercle" })}
      </p>
    </div>
  );
}
