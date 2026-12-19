"use client";

import { useEffect, useRef, useState } from "react";
import { PARTS, drawFrame, mix, toFrame, type Actor } from "./poses";
import { useInView, useReducedMotion } from "./useMotion";

const FLOOR = 372;
const STROKE: Record<(typeof PARTS)[number], number> = {
  armBack: 17,
  legBack: 25,
  legFront: 25,
  torso: 40,
  shorts: 37,
  armEdge: 25,
  armFront: 17,
};

/** People around the circle: far side only, so nobody covers the fight. */
const CROWD = Array.from({ length: 27 }, (_, i) => {
  const angle = Math.PI * (1.04 + (0.92 * i) / 26);
  return {
    x: Math.round(400 + Math.cos(angle) * 362),
    y: Math.round(FLOOR - 62 + Math.sin(angle) * 62 + (i % 3) * 5),
    size: 13 + (i % 4),
  };
});

function Figure({ id, actor, colour }: { id: "a" | "b"; actor: Actor; colour: string }) {
  // Drawn once by React, then moved directly: the strings must not change.
  const [first] = useState(() => drawFrame(toFrame(actor)));
  const [x] = useState(actor.x);
  return (
    <g data-actor={id} transform={`translate(${x} ${FLOOR}) scale(${id === "a" ? 1 : -1} 1)`}>
      {PARTS.map((part) => (
        <path
          key={part}
          data-part={part}
          d={first[part]}
          fill="none"
          stroke={part === "shorts" ? "#A74632" : part === "armEdge" ? "#090D0B" : colour}
          strokeWidth={STROKE[part]}
          strokeLinecap={part === "shorts" ? "butt" : "round"}
          strokeLinejoin="round"
          opacity={part === "armBack" || part === "legBack" ? 0.72 : part === "armEdge" ? 0.4 : 1}
        />
      ))}
      <circle data-part="head" cx={first.head.cx} cy={first.head.cy} r={23} fill={colour} />
    </g>
  );
}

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
  /** Left figure, then right figure. */
  breathLabels: [string, string];
}) {
  const svg = useRef<SVGSVGElement>(null);
  const current = useRef({ a: toFrame(a), b: toFrame(b) });
  const inView = useInView(svg, 0.1);
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = svg.current;
    if (!root) return;
    const from = current.current;
    const to = { a: toFrame(a), b: toFrame(b) };

    const draw = (id: "a" | "b", frame: number[], sway: number) => {
      const group = root.querySelector(`[data-actor="${id}"]`);
      const shape = drawFrame(frame, sway);
      group?.setAttribute(
        "transform",
        `translate(${frame[0].toFixed(1)} ${FLOOR}) scale(${id === "a" ? 1 : -1} 1)`,
      );
      for (const part of PARTS) {
        group?.querySelector(`[data-part="${part}"]`)?.setAttribute("d", shape[part]);
      }
      const head = group?.querySelector('[data-part="head"]');
      head?.setAttribute("cx", shape.head.cx);
      head?.setAttribute("cy", shape.head.cy);
    };

    if (reduced || !inView) {
      current.current = to;
      draw("a", to.a, 0);
      draw("b", to.b, 0);
      return;
    }

    const start = performance.now();
    let request = 0;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / speed));
      const eased = 1 - Math.pow(1 - t, 3);
      current.current = { a: mix(from.a, to.a, eased), b: mix(from.b, to.b, eased) };
      draw("a", current.current.a, Math.sin(now / 420) * 1.8);
      draw("b", current.current.b, Math.sin(now / 420 + 1.6) * 1.8);
      request = requestAnimationFrame(tick);
    };
    request = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(request);
    // Poses are compared by value; callers build new objects on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [a.pose, a.x, b.pose, b.x, speed, inView, reduced]);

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

      <Figure id="b" actor={b} colour="#C09B55" />
      <Figure id="a" actor={a} colour="#E9DFCA" />

      {impact && (
        <g key={`impact-${beat}`} transform={`translate(${impact} ${FLOOR - 190})`}>
          <g className="impact" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round">
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <line key={angle} x1={20} x2={36} transform={`rotate(${angle + 15})`} />
            ))}
          </g>
        </g>
      )}

      {([["a", a, 24, "#E9DFCA"], ["b", b, 536, "#C09B55"]] as const).map(([id, actor, x, colour]) => (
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
