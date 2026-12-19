import type { CSSProperties, ReactNode } from "react";
import { PARTS, drawFrame, toFrame, type PoseName } from "@/components/motion/poses";
import { MAP_HEIGHT, MAP_WIDTH, islandPath } from "@/data/island";

const turn = (i: number) => ({ "--i": i }) as CSSProperties;

/** S02, S04, S05, S14 and S15, by position in data/sources.ts. */
const READ = [1, 3, 4, 13, 14];

/** Fifteen sources; the five that could be read turn gold. */
const sourcesRead = Array.from({ length: 15 }, (_, i) => {
  const x = 52 + (i % 5) * 46;
  const y = 22 + Math.floor(i / 5) * 54;
  const order = READ.indexOf(i);
  return (
    <g key={i} transform={`translate(${x} ${y})`}>
      <path d="M0 0H24L32 8V44H0Z" fill="none" stroke="#9B9A90" strokeWidth={2} />
      {order >= 0 && (
        <g className="art-appear" style={turn(order * 2)}>
          <path d="M0 0H24L32 8V44H0Z" fill="#C09B55" />
          <path d="M7 17H25M7 25H25M7 33H18" stroke="#090D0B" strokeWidth={2.5} />
        </g>
      )}
    </g>
  );
});

/** The panel behind each drawing: brand.obsidian. */
const GROUND = "#141A17";

const standing = drawFrame(toFrame({ pose: "stand", x: 0, breath: 1 }));

const body = (colour: string, extra = 0) => (
  <g fill="none" stroke={colour} strokeLinecap="round" strokeLinejoin="round">
    {PARTS.filter((p) => p !== "shorts" && p !== "armEdge").map((part) => (
      <path key={part} d={standing[part]} strokeWidth={(part === "torso" ? 40 : 22) + extra} />
    ))}
    <circle cx={standing.head.cx} cy={standing.head.cy} r={22 + extra / 2} fill={colour} stroke="none" />
  </g>
);

/** Six invented fighters leave; only their empty outlines stay. */
const sixRemoved = Array.from({ length: 6 }, (_, i) => (
  <g key={i} transform={`translate(${40 + i * 48} 178) scale(0.6)`}>
    {body("#9B9A90", 7)}
    {body(GROUND)}
    <g className="art-leave" style={turn(i)}>
      {body("#A74632")}
    </g>
  </g>
));

/** Colour spreads from the north to the whole island. */
const wholeIsland = (
  <svg x={100} y={8} width={120} height={184} viewBox={`-10 -10 ${MAP_WIDTH + 30} ${MAP_HEIGHT + 10}`}>
    <path d={islandPath} fill="none" stroke="#9B9A90" strokeWidth={9} />
    <path d={islandPath} fill="#A74632" className="art-spread" />
    <circle cx={363} cy={41} r={20} fill="#E9DFCA" />
  </svg>
);

const wire = (pose: PoseName, x: number, flip: boolean, first: number): ReactNode => {
  const shape = drawFrame(toFrame({ pose, x: 0, breath: 1 }));
  return (
    <g transform={`translate(${x} 182) scale(${flip ? -0.72 : 0.72} 0.72)`} fill="none" stroke={flip ? "#C09B55" : "#E9DFCA"} strokeWidth={5} strokeLinejoin="round">
      {PARTS.filter((p) => p !== "shorts" && p !== "armEdge").map((part, i) => (
        <path key={part} d={shape[part]} pathLength={1} className="art-draw" style={turn(first + i)} />
      ))}
      <circle cx={shape.head.cx} cy={shape.head.cy} r={20} pathLength={1} className="art-draw" style={turn(first + 5)} />
    </g>
  );
};

/** Two fighters who are only lines so far: code without a game. */
const onlyLines = (
  <>
    {wire("guard", 112, false, 0)}
    {wire("guard", 208, true, 3)}
    <path d="M28 186H292" stroke="#A74632" strokeWidth={3} />
  </>
);

/** Each drawing restates a fact from its own article. */
const ART: Record<string, ReactNode> = {
  "reading-the-sources": sourcesRead,
  "starting-the-site-again": sixRemoved,
  "a-national-vision": wholeIsland,
  "first-combat-code": onlyLines,
};

export const hasArt = (slug: string) => slug in ART;

export function ArticleArt({ slug, className = "" }: { slug: string; className?: string }) {
  if (!hasArt(slug)) return null;
  return (
    <svg viewBox="0 0 320 200" aria-hidden className={`art block h-auto bg-brand-obsidian ${className}`}>
      {ART[slug]}
    </svg>
  );
}
