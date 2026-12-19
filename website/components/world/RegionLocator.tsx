import { MAP_HEIGHT, MAP_WIDTH, islandPath, regionMarkers } from "@/data/island";

/**
 * The island with one place marked. Decorative: the page names the area.
 * Without a slug, only the coast is drawn: the place is not known.
 */
export function RegionLocator({
  slug,
  label,
  className = "",
}: {
  slug?: string;
  /** Replaces the town name, when the town may not be the right one. */
  label?: string;
  className?: string;
}) {
  const marker = regionMarkers.find((m) => m.slug === slug);
  return (
    <svg viewBox={`-90 -10 ${MAP_WIDTH + 120} ${MAP_HEIGHT}`} aria-hidden className={className}>
      {marker && <path d={islandPath} className="map-land fill-brand-red-earth" />}
      <path
        d={islandPath}
        pathLength={1}
        className={`map-coast fill-none ${marker ? "stroke-brand-red-earth" : "stroke-brand-stone"}`}
        strokeWidth={marker ? 10 : 5}
        strokeLinejoin="round"
      />
      {marker && <Marker {...marker} place={label ?? marker.place} />}
    </svg>
  );
}

function Marker({ at, side, place }: Pick<(typeof regionMarkers)[number], "at" | "side" | "place">) {
  return (
    <>
      <circle
        cx={at.x}
        cy={at.y}
        r={46}
        strokeWidth={6}
        className="map-ring fill-none stroke-brand-ivory"
        style={{ animationDelay: "900ms" }}
      />
      <circle cx={at.x} cy={at.y} r={13} className="map-place fill-brand-ivory" />
      <text
        x={side === "left" ? at.x - 28 : at.x + 28}
        y={at.y + 14}
        textAnchor={side === "left" ? "end" : "start"}
        className="map-place fill-brand-ivory font-body text-[42px] font-semibold"
        stroke="#090D0B"
        strokeWidth={8}
        paintOrder="stroke"
      >
        {place}
      </text>
    </>
  );
}
