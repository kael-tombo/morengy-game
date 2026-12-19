"use client";

import { useState } from "react";
import { useLocale } from "@/lib/i18n";
import { PageHeader } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/Button";
import { LIGHTS, Landscape, type Light } from "@/components/world/Landscape";
import { arenas } from "@/data/arenas";
import { regions } from "@/data/regions";
import type { LocalizedContent } from "@/types";

const LIGHT_NAMES: Record<Light, LocalizedContent> = {
  dawn: { en: "Dawn", fr: "Aube" },
  midday: { en: "Midday", fr: "Midi" },
  dusk: { en: "Dusk", fr: "Crépuscule" },
  night: { en: "Night", fr: "Nuit" },
};

export function ArenasView() {
  const { t, tx } = useLocale();
  const [light, setLight] = useState<Light>("dusk");
  return (
    <>
      <PageHeader title={t.game.arenasTitle} subtitle={t.game.arenasSub}>
        <p className="mt-6 max-w-content border-l-2 border-brand-gold pl-4 text-brand-stone">
          {tx({
            en: "These drawings are first sketches of a mood, not views of the real places and not images from the game.",
            fr: "Ces dessins sont de premières esquisses d'ambiance, ni des vues des lieux réels ni des images du jeu.",
          })}
        </p>
      </PageHeader>

      <fieldset className="sticky top-16 z-40 border-b border-brand-ivory/15 bg-brand-deep-black">
        <legend className="sr-only">{tx({ en: "Time of day", fr: "Moment de la journée" })}</legend>
        <div className="shell flex gap-5 sm:gap-8">
          {LIGHTS.map((option) => (
            <label
              key={option}
              className={`flex min-h-[52px] cursor-pointer items-center border-b-2 transition-colors duration-150 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand-gold ${
                option === light
                  ? "border-brand-gold text-brand-ivory"
                  : "border-transparent text-brand-ivory/75 hover:text-brand-ivory"
              }`}
            >
              <input
                type="radio"
                name="light"
                className="sr-only"
                checked={option === light}
                onChange={() => setLight(option)}
              />
              {tx(LIGHT_NAMES[option])}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="shell section">
        {regions.map((region) => {
          const list = arenas.filter((a) => a.regionId === region.id);
          if (list.length === 0) return null;
          return (
            <section
              key={region.id}
              className="grid gap-6 border-t border-brand-ivory/20 py-10 md:grid-cols-[4fr_8fr]"
            >
              <div className="md:sticky md:top-36 md:self-start">
                <h2 className="text-2xl uppercase text-brand-gold">{tx(region.name)}</h2>
                <TextLink href={`/world/${region.slug}`}>
                  {tx({ en: "About this area", fr: "À propos de cette zone" })}
                </TextLink>
              </div>
              <ul className="space-y-14">
                {list.map((arena) => (
                  <li key={arena.id} id={arena.slug} className="scroll-mt-36">
                    <div data-reveal className="overflow-hidden">
                      <Landscape slug={arena.slug} light={light} />
                    </div>
                    <h3 className="mt-5 text-2xl">{arena.name}</h3>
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
