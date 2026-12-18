import Link from "next/link";
import type { WorldRegion } from "@/types";
import { MapPin } from "lucide-react";

/** Region card for the national exploration experience. */
export function RegionCard({ region }: { region: WorldRegion }) {
  const arenaCount = region.arenaSlugs.length;
  const fighterCount = region.fighterSlugs.length;

  return (
    <article className="card card-hover flex h-full flex-col p-6">
      <div className="flex items-center gap-3">
        <span
          aria-hidden
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-moraingy-gold/40 bg-moraingy-gold/10"
        >
          <MapPin size={18} className="text-moraingy-gold" />
        </span>
        <div>
          <h3 className="text-lg font-semibold text-moraingy-ivory">
            {region.name}
          </h3>
          {region.nameLocal && (
            <p className="font-display text-xs italic text-moraingy-gold/80">
              {region.nameLocal}
            </p>
          )}
        </div>
      </div>

      <p className="mt-4 flex-grow text-sm leading-relaxed text-moraingy-ivory/70">
        {region.introduction.en}
      </p>

      <dl className="mt-4 space-y-1.5 text-sm text-moraingy-ivory/70">
        <div className="flex justify-between gap-3 border-t border-moraingy-gold/10 pt-3">
          <dt className="text-moraingy-stone">Localities</dt>
          <dd className="text-right">
            {region.localities.length > 0
              ? region.localities.slice(0, 3).join(", ") +
                (region.localities.length > 3 ? "…" : "")
              : "None listed yet"}
          </dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-moraingy-stone">Published fighters</dt>
          <dd>{fighterCount}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-moraingy-stone">Proposed arenas</dt>
          <dd>{arenaCount}</dd>
        </div>
      </dl>

      <div className="mt-5">
        <Link
          href={`/world/${region.slug}`}
          className="text-sm font-semibold text-moraingy-gold transition-colors hover:text-moraingy-ivory"
          aria-label={`Explore ${region.name}`}
        >
          Explore {region.name} →
        </Link>
      </div>
    </article>
  );
}
