"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/lib/i18n";
import { generations } from "@/data/legends";
import { Figure, useFigures, type Placed } from "./Figures";
import { useInView, useReducedMotion } from "./useMotion";

const FLOOR = 300;
const X = [95, 285, 475, 665];
const LAST = X.length - 1;

/** A flame handed from one generation to the next, once, then by choice. */
export function Torch() {
  const { tx } = useLocale();
  const svg = useRef<SVGSVGElement>(null);
  const inView = useInView(svg, 0.6);
  const reduced = useReducedMotion();
  const [holder, setHolder] = useState(0);
  const [handed, setHanded] = useState(false);

  useEffect(() => {
    if (handed || !inView) return;
    if (reduced || holder === LAST) return setHanded(true);
    const timer = setTimeout(() => setHolder((n) => n + 1), 1000);
    return () => clearTimeout(timer);
  }, [handed, inView, reduced, holder]);

  const actors: Placed[] = X.map((x, i) => ({
    x,
    breath: 1,
    pose: i === holder ? "carry" : i === holder + 1 ? "reach" : "stand",
  }));
  useFigures(svg, actors, { floor: FLOOR, speed: 600, idle: false });

  return (
    <div>
      <svg
        ref={svg}
        viewBox="0 0 800 330"
        role="img"
        aria-label={tx({
          en: "Four drawn figures passing a torch from left to right",
          fr: "Quatre silhouettes dessinées se transmettent un flambeau de gauche à droite",
        })}
        className="mx-auto h-auto w-full max-w-4xl"
      >
        <line x1={20} x2={780} y1={FLOOR + 14} y2={FLOOR + 14} stroke="#A74632" strokeWidth={4} />
        {actors.map((actor, i) => (
          <Figure key={i} id={i} actor={actor} floor={FLOOR} colour={i <= holder ? "#E9DFCA" : "#4A524C"} />
        ))}
        <g className="torch" style={{ transform: `translate(${X[holder] + 62}px, ${FLOOR - 236}px)` }}>
          <line x1={-5} y1={34} x2={2} y2={-8} stroke="#80663D" strokeWidth={9} strokeLinecap="round" />
          <path d="M3 -62C22 -40 24 -24 16 -12C11 -4 -6 -4 -11 -12C-19 -26 -4 -36 3 -62Z" fill="#C09B55" />
          <path d="M3 -36C12 -24 12 -16 8 -10C5 -6 -2 -6 -4 -10C-8 -18 0 -24 3 -36Z" fill="#E9DFCA" />
        </g>
      </svg>
      <ol className="mt-8 grid gap-x-5 sm:grid-cols-2 lg:grid-cols-4">
        {generations.map(({ name, text }, i) => (
          <li key={name.en}>
            <button
              type="button"
              aria-current={i === holder ? "step" : undefined}
              onClick={() => {
                setHanded(true);
                setHolder(i);
              }}
              className="group relative flex h-full w-full flex-col items-start border-t border-brand-ivory/25 py-4 text-left"
            >
              <span
                aria-hidden
                className={`absolute inset-x-0 -top-px h-[3px] origin-left bg-brand-gold transition-transform duration-300 ease-emphasized ${
                  i === holder ? "scale-x-100" : "scale-x-0"
                }`}
              />
              <span
                className={`font-display text-2xl uppercase transition-colors duration-150 ${
                  i === holder ? "text-brand-gold" : "group-hover:text-brand-gold"
                }`}
              >
                {tx(name)}
              </span>
              <span className="mt-1 text-lg text-brand-ivory/85">{tx(text)}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
