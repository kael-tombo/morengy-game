import type { GameArena } from "@/types";
import { FeatureStatusBadge } from "@/components/ui/StatusBadge";

interface ArenaCardProps {
  arena: GameArena;
}

/** Arena concept card — always labeled as concept. */
export function ArenaCard({ arena }: ArenaCardProps) {
  return (
    <article className="card card-hover flex flex-col p-6">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <FeatureStatusBadge status={arena.status} />
        <span className="rounded-full border border-moraingy-gold/40 bg-moraingy-deep/70 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-moraingy-gold">
          {arena.kind === "CONCEPT" ? "Concept arena" : "Documented venue"}
        </span>
      </div>
      <h3 className="text-lg font-semibold text-moraingy-ivory">{arena.name}</h3>
      <p className="mt-1 font-display text-xs uppercase tracking-[0.18em] text-moraingy-stone">
        {arena.locationLabel}
      </p>
      <p className="mt-3 flex-grow text-sm leading-relaxed text-moraingy-ivory/70">
        {arena.description.en}
      </p>
      <p className="mt-4 border-t border-moraingy-gold/10 pt-3 text-xs italic text-moraingy-stone">
        {arena.inspirationNote}
      </p>
    </article>
  );
}
