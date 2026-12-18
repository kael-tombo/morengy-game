import Link from "next/link";
import type { FighterRecord } from "@/types";

const generationLabels: Record<FighterRecord["generation"], string> = {
  HISTORICAL: "Historical generation",
  FORMER: "Former generation",
  CONTEMPORARY: "Contemporary generation",
  EMERGING: "Emerging generation",
  UNKNOWN: "Generation unknown",
};

/** Fighter card. Real-person content only appears after clearance. */
export function FighterCard({ fighter }: { fighter: FighterRecord }) {
  const isFictional = fighter.identityType === "FICTIONAL_CHARACTER";
  const character = fighter.gameCharacter;

  return (
    <article className="card card-hover flex h-full flex-col overflow-hidden">
      {/* Portrait area: labeled placeholder, never fabricated photography */}
      <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden border-b border-moraingy-gold/15 bg-gradient-to-b from-moraingy-obsidian to-moraingy-deep">
        <span
          aria-hidden
          className="select-none font-display text-8xl text-moraingy-gold/20"
        >
          {fighter.displayName.charAt(0)}
        </span>
        <span className="absolute bottom-3 left-3 rounded-full border border-moraingy-gold/50 bg-moraingy-deep/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-moraingy-gold">
          {isFictional ? "Fictional character" : "Approved portrait pending"}
        </span>
      </div>

      <div className="flex flex-grow flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-semibold text-moraingy-ivory">
              {fighter.displayName}
            </h3>
            {fighter.aliases[0] && (
              <p className="text-sm italic text-moraingy-gold/80">
                &ldquo;{fighter.aliases[0]}&rdquo;
              </p>
            )}
          </div>
        </div>

        <dl className="mt-3 space-y-1 text-sm text-moraingy-ivory/70">
          <div className="flex gap-2">
            <dt className="sr-only">Region</dt>
            <dd>{fighter.origin.regionLabel ?? "Region unrecorded"}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="sr-only">Generation</dt>
            <dd>{generationLabels[fighter.generation]}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="sr-only">Discipline</dt>
            <dd>{fighter.disciplines.join(", ")}</dd>
          </div>
        </dl>

        {character && (
          <div className="mt-3 border-t border-moraingy-gold/10 pt-3 text-xs">
            <p className="font-semibold uppercase tracking-wider text-moraingy-stone">
              Game availability
            </p>
            <p className="mt-1 text-moraingy-ivory/70">
              {character.playableStatus === "NOT_IMPLEMENTED" &&
                "Not playable — concept roster only"}
              {character.playableStatus === "IN_DEVELOPMENT" &&
                "In development"}
              {character.playableStatus === "AVAILABLE" &&
                "Available in a released build"}
            </p>
          </div>
        )}

        <div className="mt-auto pt-4">
          <Link
            href={`/fighters/${fighter.slug}`}
            className="text-sm font-semibold text-moraingy-gold transition-colors hover:text-moraingy-ivory"
            aria-label={`View profile of ${fighter.displayName}`}
          >
            View profile →
          </Link>
        </div>
      </div>
    </article>
  );
}
