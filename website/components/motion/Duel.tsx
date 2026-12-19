"use client";

import { useRef } from "react";
import { Figure, useFigures } from "./Figures";
import type { Actor } from "./poses";

const FLOOR = 372;
/** People around the circle: far side only, so nobody covers the fight. */
const CROWD = Array.from({ length: 27 }, (_, i) => {
  const angle = Math.PI * (1.04 + (0.92 * i) / 26);
  return {
    x: Math.round(400 + Math.cos(angle) * 362),
    y: Math.round(FLOOR - 62 + Math.sin(angle) * 62 + (i % 3) * 5),
    size: 13 + (i % 4),
  };
});

/**
 * Two figures in a circle. Change the actors and they move to the new pose.
 * `beat` sends one drum pulse through the ground each time it changes;
 * `impact` marks where a strike lands.
 */
export function Duel({
  a,
  b,
  beat,
  impact,
  speed = 420,
  label,
  breathLabels,
}: {
  a: Actor;
  b: Actor;
  beat: number;
  impact?: number;
  speed?: number;
  label: string;
  /** Left figure, then right figure. Leave out to hide the breath bars. */
  breathLabels?: [string, string];
}) {
  const svg = useRef<SVGSVGElement>(null);
  useFigures(svg, [a, { ...b, flip: true }], { floor: FLOOR, speed });

  return (
    <svg ref={svg} viewBox="0 40 800 396" role="img" aria-label={label} className="h-auto w-full">
      <g key={`crowd-${impact ? beat : "still"}`} className={impact ? "crowd-jump" : undefined}>
        {CROWD.map(({ x, y, size }, i) => (
          <g key={x} fill={i % 2 ? "#232C27" : "#2B342E"}>
            <circle cx={x} cy={y - size * 2.6} r={size} />
            <path
              d={`M${x - size * 1.7} ${y + size * 2}Q${x - size * 1.5} ${y - size * 1.5} ${x} ${y - size * 1.5}T${x + size * 1.7} ${y + size * 2}Z`}
            />
          </g>
        ))}
      </g>

      <ellipse cx={400} cy={FLOOR} rx={372} ry={52} fill="#3A211A" />
      <ellipse cx={400} cy={FLOOR} rx={372} ry={52} fill="none" stroke="#A74632" strokeWidth={4} />
      <ellipse
        key={`beat-${beat}`}
        className="drum-pulse"
        cx={400}
        cy={FLOOR}
        rx={372}
        ry={52}
        fill="none"
        stroke="#C09B55"
        strokeWidth={3}
      />

      <Figure id={1} actor={{ ...b, flip: true }} floor={FLOOR} colour="#C09B55" />
      <Figure id={0} actor={a} floor={FLOOR} colour="#E9DFCA" />

      {impact && (
        <g key={`impact-${beat}`} transform={`translate(${impact} ${FLOOR - 190})`}>
          <g className="impact" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round">
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <line key={angle} x1={20} x2={36} transform={`rotate(${angle + 15})`} />
            ))}
          </g>
        </g>
      )}

      {breathLabels && ([["a", a, 24, "#E9DFCA"], ["b", b, 536, "#C09B55"]] as const).map(([id, actor, x, colour]) => (
        <g key={id}>
          <text
            x={id === "a" ? x : x + 240}
            y={74}
            textAnchor={id === "a" ? "start" : "end"}
            className="font-body text-[34px] sm:text-[24px]"
            fill="#E9DFCA"
          >
            {breathLabels[id === "a" ? 0 : 1]}
          </text>
          <rect x={x} y={86} width={240} height={10} fill="#2B342E" />
          <rect
            x={x}
            y={86}
            width={240}
            height={10}
            fill={colour}
            className="breath-bar"
            style={{
              transform: `scaleX(${actor.breath})`,
              transformOrigin: id === "a" ? "left" : "right",
            }}
          />
        </g>
      ))}
    </svg>
  );
}
