"use client";

import { useLocale } from "@/lib/i18n";
import { BackLink, TextLink } from "@/components/ui/Button";
import { SourceList } from "@/components/ui/SourceList";
import { FighterLedger } from "@/components/fighters/FighterLedger";
import { Landscape } from "@/components/world/Landscape";
import { RegionLocator } from "@/components/world/RegionLocator";
import { arenas } from "@/data/arenas";
import { fighters } from "@/data/fighters";
import { publicFighters } from "@/domain/validation";
import type { RegionRecord } from "@/types";

export function RegionView({ region }: { region: RegionRecord }) {
  const { t, tx } = useLocale();
  const local = publicFighters(fighters).filter((f) => region.fighterSlugs.includes(f.slug));
  const proposals = arenas.filter((a) => region.proposedArenas.includes(a.slug));

  return (
    <>
      <header className="border-b border-brand-ivory/15">
        <div className="shell grid gap-10 pb-12 pt-10 md:grid-cols-[1fr_auto] md:pb-16">
          <div>
          <BackLink href="/world">{t.world.title}</BackLink>
          <h1 className="display-title rise mt-6">{tx(region.name)}</h1>
          <p className="mt-4 text-lg text-brand-gold">
            {tx({ en: "Proposed chapter:", fr: "Chapitre proposé :" })} {tx(region.narrativeGroup)}
          </p>
          <p className="prose-heritage mt-6 max-w-content">{tx(region.intro)}</p>
          <p className="mt-4 text-brand-stone">{region.knownLocalities.join(", ")}</p>
          </div>
          <RegionLocator slug={region.slug} className="mx-auto h-auto w-56 self-center md:w-64 lg:mr-12 lg:w-72" />
        </div>
      </header>

      <div className="shell space-y-16 py-12 md:py-20">
        <section>
          <h2 className="text-3xl uppercase">{t.fighters.title}</h2>
          <div className="mt-6">
            {local.length > 0 ? (
              <FighterLedger fighters={local} />
            ) : (
              <div className="border-y border-brand-ivory/20 py-8">
                <p className="max-w-content text-lg">
                  {tx({
                    en: "No fighter from here is in the register yet. That is a gap in our research, not in the region's history.",
                    fr: "Aucun combattant d'ici n'est encore dans le registre. C'est une lacune de notre recherche, pas de l'histoire de la région.",
                  })}
                </p>
                <TextLink href="/community/submit-fighter">{t.home.ctaNominate}</TextLink>
              </div>
            )}
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-[4fr_8fr]">
          <h2 className="text-2xl uppercase">
            {tx({ en: "What we still need to learn", fr: "Ce qu'il nous reste à apprendre" })}
          </h2>
          <ul className="max-w-content space-y-3 text-lg">
            {region.researchGaps.map((gap) => (
              <li key={gap.en} className="border-l-2 border-brand-red-earth pl-4">
                {tx(gap)}
              </li>
            ))}
          </ul>
        </section>

        {proposals.length > 0 && (
          <section className="grid gap-6 md:grid-cols-[4fr_8fr]">
            <h2 className="text-2xl uppercase">
              {tx({ en: "Proposed game arenas", fr: "Arènes proposées pour le jeu" })}
            </h2>
            <ul className="space-y-12">
              {proposals.map((arena) => (
                <li key={arena.id}>
                  <div data-reveal className="overflow-hidden">
                    <Landscape slug={arena.slug} light="dusk" />
                  </div>
                  <h3 className="mt-4 text-xl">{arena.name}</h3>
                  <p className="mt-1 max-w-content text-brand-ivory/85">{tx(arena.description)}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="grid gap-6 md:grid-cols-[4fr_8fr]">
          <h2 className="text-2xl uppercase">{t.common.sourcesLabel}</h2>
          <SourceList items={region.sourceIds.map((id) => ({ id }))} />
        </section>
      </div>
    </>
  );
}
