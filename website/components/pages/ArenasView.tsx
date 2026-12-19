"use client";

import { useLocale } from "@/lib/i18n";
import { PageHeader } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/Button";
import { arenas } from "@/data/arenas";
import { regions } from "@/data/regions";

export function ArenasView() {
  const { t, tx } = useLocale();
  return (
    <>
      <PageHeader title={t.game.arenasTitle} subtitle={t.game.arenasSub} />
      <div className="shell section">
        {regions.map((region) => {
          const list = arenas.filter((a) => a.regionId === region.id);
          if (list.length === 0) return null;
          return (
            <section
              key={region.id}
              className="grid gap-6 border-t border-brand-ivory/20 py-8 md:grid-cols-[4fr_8fr]"
            >
              <div>
                <h2 className="text-2xl uppercase text-brand-gold">{tx(region.name)}</h2>
                <TextLink href={`/world/${region.slug}`}>
                  {tx({ en: "About this area", fr: "À propos de cette zone" })}
                </TextLink>
              </div>
              <ul className="space-y-8">
                {list.map((arena) => (
                  <li key={arena.id} id={arena.slug} className="scroll-mt-24">
                    <h3 className="text-2xl">{arena.name}</h3>
                    <p className="mt-2 max-w-content leading-relaxed text-brand-ivory/85">
                      {tx(arena.description)}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
