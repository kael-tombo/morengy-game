"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { useLocale } from "@/lib/i18n";
import { MAP_HEIGHT, islandPath, regionMarkers } from "@/data/island";
import { useNameMorph } from "@/components/motion/useNameMorph";
import type { FighterRecord } from "@/types";

const STEP = 38;

/** First at the centre, the next six around it. */
const around = (n: number) =>
  n === 0
    ? { x: 0, y: 0 }
    : { x: Math.cos((n * Math.PI) / 3) * STEP, y: Math.sin((n * Math.PI) / 3) * STEP };

/** A dot near the fighter's area, or offshore when no area is documented. */
export function placeFighters(fighters: FighterRecord[]) {
  const used = new Map<string, number>();
  return fighters.map((fighter) => {
    const marker = regionMarkers.find((m) => m.slug === fighter.origin.regionId);
    const key = marker?.slug ?? "offshore";
    const n = used.get(key) ?? 0;
    used.set(key, n + 1);
    const { x, y } = marker
      ? { x: marker.at.x + around(n).x, y: marker.at.y + around(n).y }
      : { x: 375 + (n % 6) * STEP, y: 600 + Math.floor(n / 6) * STEP };
    return { fighter, placed: Boolean(marker), x: Math.round(x), y: Math.round(y) };
  });
}

/** One dot per fighter. It repeats the list, so it is hidden from readers. */
export function RegisterMap({
  register,
  shown,
  active,
  onActive,
}: {
  register: FighterRecord[];
  shown: FighterRecord[];
  active: string | null;
  onActive: (slug: string | null) => void;
}) {
  const { tx } = useLocale();
  const morph = useNameMorph();
  const visible = new Set(shown.map((f) => f.slug));
  const dots = placeFighters(register);
  const placed = dots.filter((d) => d.placed).length;
  const pointed = register.find((f) => f.slug === active);

  return (
    <figure className="flex items-end gap-6 xl:block">
      <svg viewBox={`0 -40 610 ${MAP_HEIGHT + 50}`} aria-hidden className="h-auto w-40 shrink-0 sm:w-56 xl:w-full">
        <path d={islandPath} className="map-land fill-brand-red-earth" />
        <path
          d={islandPath}
          pathLength={1}
          className="map-coast fill-none stroke-brand-red-earth"
          strokeWidth={10}
          strokeLinejoin="round"
        />
        {dots.map(({ fighter, placed: known, x, y }, i) => (
          <Link
            key={fighter.slug}
            href={`/fighters/${fighter.slug}`}
            prefetch={false}
            tabIndex={-1}
            onClick={(e) => morph(e, fighter.slug)}
            onMouseEnter={() => onActive(fighter.slug)}
            onMouseLeave={() => onActive(null)}
          >
            <g className="register-dot" style={{ "--i": i } as CSSProperties}>
              {active === fighter.slug && (
                <circle cx={x} cy={y} r={34} strokeWidth={5} className="map-ring fill-none stroke-brand-gold" />
              )}
              <circle cx={x} cy={y} r={STEP / 2} fill="transparent" />
              <circle
                cx={x}
                cy={y}
                r={13}
                strokeWidth={4}
                data-dot={fighter.slug}
                data-state={active === fighter.slug ? "active" : visible.has(fighter.slug) ? "in" : "out"}
                className={known ? "fill-brand-ivory stroke-brand-ivory" : "fill-brand-deep-black stroke-brand-stone"}
              />
            </g>
          </Link>
        ))}
      </svg>
      <figcaption className="text-sm text-brand-stone xl:mt-5">
        <span aria-hidden className="block min-h-[2.2em] font-display text-xl uppercase leading-tight text-brand-gold">
          {pointed?.displayName}
        </span>
        <span className="mt-2 block">
          {tx({
            en: `On the island: ${placed} fighters whose area is documented. Offshore: ${register.length - placed} we cannot place yet.`,
            fr: `Sur l'île : ${placed} combattants dont la zone est documentée. Au large : ${register.length - placed} que nous ne pouvons pas encore situer.`,
          })}
        </span>
      </figcaption>
    </figure>
  );
}
