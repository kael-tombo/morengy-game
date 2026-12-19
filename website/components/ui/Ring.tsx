import type { CSSProperties } from "react";

/** A circle in equal parts. Parts that are true are gold. */
export function Ring({ parts, className = "" }: { parts: boolean[]; className?: string }) {
  const share = 1 / parts.length;
  return (
    <svg viewBox="0 0 200 200" aria-hidden className={`h-auto ${className}`}>
      <g transform="rotate(-90 100 100)" fill="none" strokeWidth={14}>
        {parts.map((known, i) => {
          const arc = {
            cx: 100,
            cy: 100,
            r: 84,
            pathLength: 1,
            transform: `rotate(${i * share * 360} 100 100)`,
          };
          return (
            <g key={i}>
              <circle {...arc} stroke="#2B342E" strokeDasharray={`${share - 0.025} 1`} />
              <circle
                {...arc}
                data-known={known}
                className="ring-part stroke-brand-gold"
                style={{ "--i": i, "--share": known ? share - 0.025 : 0 } as CSSProperties}
              />
            </g>
          );
        })}
      </g>
      <text x={100} y={116} textAnchor="middle" className="fill-brand-ivory font-display text-[46px]">
        {parts.filter(Boolean).length}/{parts.length}
      </text>
    </svg>
  );
}
