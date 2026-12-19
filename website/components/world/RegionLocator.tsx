import { MAP_HEIGHT, MAP_WIDTH, islandPath, regionMarkers } from "@/data/island";

/** The island with one place marked. Decorative: the page names the area. */
export function RegionLocator({ slug, className = "" }: { slug: string; className?: string }) {
  const marker = regionMarkers.find((m) => m.slug === slug);
  if (!marker) return null;
  const { at, side, place } = marker;
  return (
    <svg viewBox={`-90 -10 ${MAP_WIDTH + 120} ${MAP_HEIGHT}`} aria-hidden className={className}>
      <path d={islandPath} className="map-land fill-brand-red-earth" />
      <path
        d={islandPath}
        pathLength={1}
        className="map-coast fill-none stroke-brand-red-earth"
        strokeWidth={10}
        strokeLinejoin="round"
      />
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
    </svg>
  );
}
