"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { useLocale } from "@/lib/i18n";
import { MAP_HEIGHT, MAP_WIDTH, islandPath, regionMarkers } from "@/data/island";
import { regions } from "@/data/regions";
import { fighters } from "@/data/fighters";
import { publicFighters } from "@/domain/validation";

const documented = new Set(publicFighters(fighters).map((f) => f.origin.regionId));

/**
 * Illustrative map. A filled marker means the register has at least one
 * fighter from that area; a hollow one is an open research gap.
 */
export function IslandMap({
  className = "",
  active,
  onActive,
}: {
  className?: string;
  /** Slug of the area to point at, shared with a list beside the map. */
  active?: string | null;
  onActive?: (slug: string | null) => void;
}) {
  const { tx } = useLocale();
  return (
    <figure className={className}>
      <svg
        viewBox={`-70 -10 ${MAP_WIDTH + 80} ${MAP_HEIGHT}`}
        className="h-auto w-full"
        role="group"
        aria-label={tx({
          en: "Map of Madagascar with nine areas to explore",
          fr: "Carte de Madagascar avec neuf zones à explorer",
        })}
      >
        <path
          d={islandPath}
          className="map-land fill-brand-red-earth"
        />
        <path
          d={islandPath}
          pathLength={1}
          className="map-coast fill-none stroke-brand-red-earth"
          strokeWidth={10}
          strokeLinejoin="round"
        />
        {regionMarkers.map(({ slug, place, side, at }, i) => {
          const region = regions.find((r) => r.slug === slug);
          const filled = documented.has(slug);
          return (
            <Link
              key={slug}
              href={`/world/${slug}`}
              aria-label={`${place}, ${region ? tx(region.name) : ""}`}
              className="map-place group"
              style={{ "--i": i } as CSSProperties}
              onMouseEnter={() => onActive?.(slug)}
              onMouseLeave={() => onActive?.(null)}
              onFocus={() => onActive?.(slug)}
              onBlur={() => onActive?.(null)}
            >
              <rect
                x={side === "left" ? at.x - 150 : at.x - 16}
                y={at.y - 20}
                width={166}
                height={40}
                fill="transparent"
              />
              {active === slug && (
                <circle cx={at.x} cy={at.y} r={22} strokeWidth={4} className="map-ring fill-none stroke-brand-ivory" />
              )}
              <circle
                cx={at.x}
                cy={at.y}
                r={active === slug ? 10 : 7}
                strokeWidth={3}
                className={`stroke-brand-ivory ${filled ? "fill-brand-ivory" : "fill-brand-deep-black"}`}
              />
              <text
                x={side === "left" ? at.x - 16 : at.x + 16}
                y={at.y + 6}
                textAnchor={side === "left" ? "end" : "start"}
                className={`fill-brand-ivory font-body text-[19px] font-semibold group-hover:underline group-focus-visible:underline ${
                  active === slug ? "underline" : ""
                }`}
                stroke="#090D0B"
                strokeWidth={4}
                paintOrder="stroke"
              >
                {place}
              </text>
            </Link>
          );
        })}
      </svg>
      <figcaption className="mt-4 text-sm text-brand-stone">
        {tx({
          en: "Solid marker: fighters documented. Hollow marker: still to be researched. Outline is illustrative.",
          fr: "Point plein : combattants documentés. Point creux : recherche à mener. Contour illustratif.",
        })}
      </figcaption>
    </figure>
  );
}
