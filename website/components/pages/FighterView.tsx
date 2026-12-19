"use client";

import Link from "next/link";
import { useLocale } from "@/lib/i18n";
import { formatPartialDate } from "@/lib/localize";
import { BackLink, TextLink } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { SourceList } from "@/components/ui/SourceList";
import { GENERATION_LABELS } from "./FightersView";
import { getRegion } from "@/data/regions";
import type { FighterRecord } from "@/types";

export function FighterView({ fighter }: { fighter: FighterRecord }) {
  const { t, tx, locale } = useLocale();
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
    <article>
      <header className="border-b border-brand-ivory/15">
        <div className="shell pb-12 pt-10 md:pb-16">
          <BackLink href="/fighters">{t.fighters.title}</BackLink>
          <h1 className="display-title rise mt-6 break-words">{fighter.displayName}</h1>
          {fighter.aliases.length > 0 && (
            <p className="mt-3 font-serif text-2xl italic text-brand-gold">
              {fighter.aliases.join(", ")}
            </p>
          )}
          <StatusPill status={fighter.editorialStatus} className="mt-6" />
        </div>
      </header>

      <div className="shell grid gap-14 py-12 md:py-20 lg:grid-cols-[8fr_4fr] lg:gap-20">
        <div className="space-y-14">
          <p className="prose-heritage max-w-content">{tx(fighter.summary)}</p>

          <section>
            <h2 className="text-2xl uppercase md:text-3xl">{t.common.evidenceLabel}</h2>
            <ol className="mt-5 border-t border-brand-ivory/20">
              {fighter.activityEvidence.map((item) => (
                <li
                  key={item.label}
                  className="grid gap-x-6 gap-y-1 border-b border-brand-ivory/20 py-4 sm:grid-cols-[11rem_1fr]"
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
            </ol>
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
    </article>
  );
}
