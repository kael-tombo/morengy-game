"use client";

import Link from "next/link";
import { useLocale } from "@/lib/i18n";
import { formatPartialDate } from "@/lib/localize";
import { BackLink, TextLink } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { SourceList } from "@/components/ui/SourceList";
import { RecordRing } from "@/components/fighters/RecordRing";
import { Road } from "@/components/motion/Road";
import { useNameMorph } from "@/components/motion/useNameMorph";
import { RegionLocator } from "@/components/world/RegionLocator";
import { GENERATION_LABELS } from "./FightersView";
import { getRegion } from "@/data/regions";
import type { FighterRecord } from "@/types";

/** The display size, or smaller so that the longest word fits a phone. */
const titleSize = (name: string) => {
  const longest = Math.max(...name.split(" ").map((word) => word.length));
  return `min(clamp(2.5rem, 5.5vw + 0.5rem, 5rem), calc((100vw - 2.5rem) / ${(longest * 0.54).toFixed(2)}))`;
};

export function FighterView({
  fighter,
  next,
}: {
  fighter: FighterRecord;
  next: Pick<FighterRecord, "slug" | "displayName">;
}) {
  const { t, tx, locale } = useLocale();
  const morph = useNameMorph();
  const { origin } = fighter;
  const region = origin.regionId ? getRegion(origin.regionId) : undefined;
  const unknown = tx({ en: "Not documented", fr: "Non documenté", mg: "Tsy voarakitra" });

  const facts: [string, React.ReactNode][] = [
    [t.fighters.filters.discipline, fighter.disciplines.join(", ")],
    [t.fighters.filters.generation, tx(GENERATION_LABELS[fighter.generation])],
    ["Club", origin.club ?? unknown],
    [
      t.fighters.filters.region,
      region ? (
        <Link href={`/world/${region.slug}`} className="underline underline-offset-4 hover:text-brand-gold">
          {[origin.regionLabel, tx(region.name)].filter(Boolean).join(", ")}
        </Link>
      ) : (
        (origin.regionLabel ?? unknown)
      ),
    ],
    [tx({ en: "Record", fr: "Fiche" }), fighter.id],
  ];

  return (
    <article data-fighter={fighter.slug}>
      <header className="border-b border-brand-ivory/15">
        <div className="shell grid grid-cols-1 gap-10 pb-12 pt-10 md:grid-cols-[1fr_auto] md:pb-16">
          <div>
          <BackLink href="/fighters">{t.fighters.title}</BackLink>
          <h1
            className="display-title mt-6 w-fit max-w-full break-words"
            style={{ fontSize: titleSize(fighter.displayName) }}
          >{fighter.displayName}</h1>
          {fighter.aliases.length > 0 && (
            <p className="rise mt-3 font-serif text-2xl italic text-brand-gold">
              {fighter.aliases.join(", ")}
            </p>
          )}
          <StatusPill status={fighter.editorialStatus} className="mt-6" />
          </div>
          <div className="justify-self-center md:mr-6 md:justify-self-end lg:mr-12">
            <RegionLocator
              slug={region?.slug}
              label={region && tx(region.name)}
              className="mx-auto h-auto w-40 md:w-52"
            />
            {!region && (
              <p className="mt-3 max-w-[13rem] text-center text-sm text-brand-stone">
                {origin.regionLabel
                  ? `${origin.regionLabel}. ${tx({ en: "Not on our map yet.", fr: "Pas encore sur notre carte." })}`
                  : tx({ en: "We do not know their area yet.", fr: "Nous ne connaissons pas encore sa zone." })}
              </p>
            )}
          </div>
        </div>
      </header>

      <div className="shell grid gap-14 py-12 md:py-20 lg:grid-cols-[8fr_4fr] lg:gap-20">
        <div className="space-y-14">
          <p className="prose-heritage max-w-content">{tx(fighter.summary)}</p>

          <RecordRing fighter={fighter} />

          <section>
            <h2 className="text-2xl uppercase md:text-3xl">{t.common.evidenceLabel}</h2>
            <div className="mt-8">
            <Road>
              {fighter.activityEvidence.map((item) => (
                <li
                  key={item.label}
                  data-ahead={!item.date}
                  className="grid gap-x-6 gap-y-1 pb-9 last:pb-0 sm:grid-cols-[10rem_1fr]"
                >
                  <span className="text-brand-stone">
                    {item.date
                      ? formatPartialDate(item.date, locale)
                      : tx({ en: "Date unknown", fr: "Date inconnue" })}
                  </span>
                  <div lang="en">
                    <p>{item.label}</p>
                    {item.note && <p className="mt-1 text-sm text-brand-stone">{item.note}</p>}
                  </div>
                </li>
              ))}
            </Road>
            </div>
          </section>

          <section>
            <h2 className="text-2xl uppercase md:text-3xl">{t.common.sourcesLabel}</h2>
            <SourceList
              items={fighter.sourceReferences.map((s) => ({ id: s.id, claim: s.claim }))}
            />
          </section>
        </div>

        <aside className="space-y-10">
          <dl className="border-t border-brand-ivory/20">
            {facts.map(([label, value]) => (
              <div key={label} className="border-b border-brand-ivory/20 py-3">
                <dt className="text-sm text-brand-stone">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div>
            <h2 className="text-xl uppercase">{t.common.rightsLabel}</h2>
            <p className="mt-2 text-brand-ivory/80">
              {tx({
                en: "Identity not verified. No permission has been requested or granted for likeness, voice or commercial use. Not a playable character.",
                fr: "Identité non vérifiée. Aucune autorisation demandée ni accordée pour l'image, la voix ou un usage commercial. Ce n'est pas un personnage jouable.",
              })}
            </p>
          </div>
          <div>
            <h2 className="text-xl uppercase">
              {tx({ en: "Is this you, or someone you know?", fr: "C'est vous, ou un proche ?" })}
            </h2>
            <p className="mt-2 text-brand-ivory/80">
              {tx({
                en: "You can ask for a correction or for this record to be removed.",
                fr: "Vous pouvez demander une correction ou le retrait de cette fiche.",
              })}
            </p>
            <TextLink href={`/contact?record=${fighter.id}`}>{t.nav.contact}</TextLink>
          </div>
        </aside>
      </div>

      <Link
        href={`/fighters/${next.slug}`}
        onClick={(e) => morph(e, next.slug)}
        className="group block border-t border-brand-ivory/15 bg-brand-obsidian"
      >
        <span className="shell flex flex-wrap items-center justify-between gap-x-10 gap-y-3 py-10 md:py-14">
          <span>
            <span className="block text-brand-stone">
              {tx({ en: "Next in the register", fr: "Suite du registre" })}
            </span>
            <span
              data-travels
              className="mt-1 inline-block font-display text-4xl uppercase transition-colors duration-150 group-hover:text-brand-gold md:text-5xl"
            >
              {next.displayName}
            </span>
          </span>
          <span
            aria-hidden
            className="text-4xl text-brand-gold transition-transform duration-300 ease-emphasized group-hover:translate-x-2"
          >
            →
          </span>
        </span>
      </Link>
    </article>
  );
}
