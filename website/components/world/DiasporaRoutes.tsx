"use client";

import type { CSSProperties } from "react";
import { useLocale } from "@/lib/i18n";
import { islandPath } from "@/data/island";
import type { LocalizedContent } from "@/types";

const HOME = { x: 640, y: 262 };

/** Places named by source S04. Positions are schematic. */
const PLACES: { name: LocalizedContent; x: number; y: number; bend: number; anchor: "start" | "end"; dx: number; dy: number }[] = [
  { name: { en: "Mayotte", fr: "Mayotte" }, x: 545, y: 226, bend: 26, anchor: "end", dx: -16, dy: 12 },
  { name: { en: "Comoros", fr: "Comores" }, x: 490, y: 172, bend: 44, anchor: "end", dx: -16, dy: 12 },
  { name: { en: "Réunion", fr: "La Réunion" }, x: 748, y: 318, bend: 26, anchor: "end", dx: 14, dy: 46 },
  { name: { en: "France", fr: "France" }, x: 372, y: 64, bend: 90, anchor: "end", dx: -16, dy: 12 },
  { name: { en: "United States", fr: "États-Unis" }, x: 42, y: 128, bend: 170, anchor: "start", dx: -8, dy: 48 },
];

/** Lines leave the island one by one, towards where moraingy is now shown. */
export function DiasporaRoutes() {
  const { tx } = useLocale();
  return (
    <figure data-reveal>
      <svg
        viewBox="0 0 800 400"
        role="img"
        aria-label={tx({
          en: "Lines from Madagascar to Mayotte, the Comoros, Réunion, France and the United States",
          fr: "Des lignes relient Madagascar à Mayotte, aux Comores, à La Réunion, à la France et aux États-Unis",
        })}
        className="h-auto w-full"
      >
        {PLACES.map(({ name, x, y, bend, anchor, dx, dy }, i) => (
          <g key={name.en} style={{ "--i": i } as CSSProperties}>
            <path
              d={`M${HOME.x} ${HOME.y}Q${(HOME.x + x) / 2} ${(HOME.y + y) / 2 - bend} ${x} ${y}`}
              pathLength={1}
              className="route fill-none stroke-brand-gold"
              strokeWidth={3}
            />
            <g className="route-end">
              <circle cx={x} cy={y} r={8} className="fill-brand-ivory" />
              <text
                x={x + dx}
                y={y + dy}
                textAnchor={anchor}
                className="fill-brand-ivory font-body text-[36px] font-semibold sm:text-[24px]"
              >
                {tx(name)}
              </text>
            </g>
          </g>
        ))}
        <path
          d={islandPath}
          transform={`translate(${HOME.x - 42} ${HOME.y - 88}) scale(0.2)`}
          className="fill-brand-red-earth stroke-brand-red-earth"
          strokeWidth={16}
          strokeLinejoin="round"
        />
      </svg>
      <figcaption className="mt-3 text-sm text-brand-stone">
        {tx({
          en: "Places named by L'Express de Madagascar in 2025. Distances and directions are not to scale.",
          fr: "Lieux cités par L'Express de Madagascar en 2025. Distances et directions non respectées.",
        })}
      </figcaption>
    </figure>
  );
}
