import type { RoadmapPhase } from "@/types";
import { PhaseStatusBadge } from "@/components/ui/StatusBadge";

interface RoadmapPhaseCardProps {
  phase: RoadmapPhase;
}

/** Roadmap phase — planning targets, never guaranteed delivery dates. */
export function RoadmapPhaseCard({ phase }: RoadmapPhaseCardProps) {
  return (
    <article className="card relative p-6 md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="font-display text-xl font-semibold text-moraingy-ivory">
          <span className="mr-3 font-accent text-sm tracking-[0.25em] text-moraingy-gold">
            {String(phase.order).padStart(2, "0")}
          </span>
          {phase.title}
        </h3>
        <PhaseStatusBadge status={phase.status} />
      </div>
      <p className="mt-2 font-display text-sm uppercase tracking-[0.15em] text-moraingy-stone">
        {phase.period}
      </p>
      <p className="mt-4 text-sm leading-relaxed text-moraingy-ivory/75">
        {phase.summary.en}
      </p>
      <ul className="mt-5 space-y-2">
        {phase.objectives.map((objective) => (
          <li
            key={objective}
            className="flex gap-3 text-sm text-moraingy-ivory/70"
          >
            <span aria-hidden className="mt-2 h-1 w-4 shrink-0 bg-moraingy-gold/60" />
            {objective}
          </li>
        ))}
      </ul>
    </article>
  );
}
