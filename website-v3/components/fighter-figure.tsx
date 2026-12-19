import type { Figure } from "@/lib/body";

/** Only the line around a body, to lay over another fighter. One may be on a page at a time. */
export function FighterOutline({ figure }: { figure: Figure }) {
  const solid = figure.parts.filter((part) => part.role !== "detail");
  const paths = solid.map((part, i) => <path key={i} d={part.d} transform={part.transform} />);
  return (
    <g className="body-outline" transform={`scale(${figure.mirror.toFixed(3)} 1)`}>
      <mask id="outside-body" maskUnits="userSpaceOnUse" x="-150" y="-220" width="300" height="260">
        <rect x="-150" y="-220" width="300" height="260" fill="#fff" />
        {paths}
      </mask>
      <g mask="url(#outside-body)">{paths}</g>
    </g>
  );
}

/** Two passes, outline then colour, so overlapping limbs read as one chalk-edged body. */
export function FighterFigure({ figure, cloth }: { figure: Figure; cloth: string }) {
  return (
    <g className="body" data-cloth={cloth} transform={`scale(${figure.mirror.toFixed(3)} 1)`}>
      {figure.parts.map((part, i) => (
        <g key={i} transform={part.transform}>
          {part.role !== "detail" && <path className="body-edge" d={part.d} />}
          <path className={`body-${part.role}`} d={part.d} />
        </g>
      ))}
    </g>
  );
}
