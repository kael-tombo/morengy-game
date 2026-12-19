"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { PARTS, drawFrame, mix, toFrame, type Actor } from "./poses";
import { useInView, useReducedMotion } from "./useMotion";

const STROKE: Record<(typeof PARTS)[number], number> = {
  armBack: 17,
  legBack: 25,
  legFront: 25,
  torso: 40,
  shorts: 37,
  armEdge: 25,
  armFront: 17,
};

export interface Placed extends Actor {
  /** Faces left instead of right. */
  flip?: boolean;
}

const place = (x: number, floor: number, flip?: boolean) =>
  `translate(${x.toFixed(1)} ${floor}) scale(${flip ? -1 : 1} 1)`;

export function Figure({ id, actor, floor, colour }: { id: number; actor: Placed; floor: number; colour: string }) {
  // Drawn once by React, then moved directly: these values must not change.
  const [first] = useState(() => ({ ...drawFrame(toFrame(actor)), at: place(actor.x, floor, actor.flip) }));
  return (
    <g data-actor={id} transform={first.at} style={{ color: colour, transition: "color 400ms" }}>
      {PARTS.map((part) => (
        <path
          key={part}
          data-part={part}
          d={first[part]}
          fill="none"
          stroke={part === "shorts" ? "#A74632" : part === "armEdge" ? "#090D0B" : "currentColor"}
          strokeWidth={STROKE[part]}
          strokeLinecap={part === "shorts" ? "butt" : "round"}
          strokeLinejoin="round"
          opacity={part === "armBack" || part === "legBack" ? 0.72 : part === "armEdge" ? 0.4 : 1}
        />
      ))}
      <circle data-part="head" cx={first.head.cx} cy={first.head.cy} r={23} fill="currentColor" />
    </g>
  );
}

/** Moves every <Figure> in the drawing to its new pose when `actors` change. */
export function useFigures(
  svg: RefObject<SVGSVGElement>,
  actors: Placed[],
  { floor, speed, idle = true }: { floor: number; speed: number; idle?: boolean },
) {
  const current = useRef(actors.map(toFrame));
  const inView = useInView(svg, 0.1);
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = svg.current;
    if (!root) return;
    const from = current.current;
    const to = actors.map(toFrame);

    const draw = (frames: number[][], sway: (i: number) => number) => {
      current.current = frames;
      frames.forEach((frame, i) => {
        const group = root.querySelector(`[data-actor="${i}"]`);
        const shape = drawFrame(frame, sway(i));
        group?.setAttribute("transform", place(frame[0], floor, actors[i].flip));
        for (const part of PARTS) {
          group?.querySelector(`[data-part="${part}"]`)?.setAttribute("d", shape[part]);
        }
        const head = group?.querySelector('[data-part="head"]');
        head?.setAttribute("cx", shape.head.cx);
        head?.setAttribute("cy", shape.head.cy);
      });
    };

    if (reduced || !inView) {
      draw(to, () => 0);
      return;
    }

    const start = performance.now();
    let request = 0;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / speed));
      const eased = 1 - Math.pow(1 - t, 3);
      draw(
        from.map((frame, i) => mix(frame, to[i], eased)),
        (i) => (idle ? Math.sin(now / 420 + i * 1.6) * 1.8 : 0),
      );
      if (idle || t < 1) request = requestAnimationFrame(tick);
    };
    request = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(request);
    // Poses are compared by value; callers build new objects on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [actors.map((a) => a.pose + a.x).join(), speed, inView, reduced]);
}
