import { chalkRing } from "@/lib/chalk";
import { fighterLeft, fighterRight, letters, logoWidth } from "@/lib/logo";

/** Proposed logo: two fighters meet fist to fist and make the M. Name it on the link around it. */
export function Logo() {
  return (
    <svg className="logo" viewBox={`0 -28 ${logoWidth} 130`} aria-hidden="true">
      <path d={fighterLeft + letters} />
      <path className="logo-rival" d={fighterRight} />
    </svg>
  );
}

const ring = chalkRing({ cx: 200, cy: 200, rx: 186, from: -78, to: 268, wobble: 4, seed: 29 });

/** The two fighters in their ring. With `out`, one of them has left it. */
export function Emblem({ out }: { out?: boolean }) {
  return (
    <svg className="emblem" viewBox={out ? "0 0 560 400" : "0 0 400 400"} aria-hidden="true">
      <path className="emblem-ring" pathLength={1} d={ring} />
      <g transform="translate(102 128) scale(2)">
        <path d={fighterLeft} />
        <path className="logo-rival" d={fighterRight} transform={out ? "translate(116 0)" : undefined} />
      </g>
    </svg>
  );
}
