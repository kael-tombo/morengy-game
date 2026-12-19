"use client";

import { useLocale } from "@/lib/i18n";
import { Torch } from "@/components/motion/Torch";
import { PageHeader } from "@/components/ui/SectionHeading";
import { FighterLedger } from "@/components/fighters/FighterLedger";
import { LinkButton } from "@/components/ui/Button";
import { fighters } from "@/data/fighters";
import { publicFighters } from "@/domain/validation";
import type { LocalizedContent } from "@/types";

/** Representation tiers — Master Blueprint v2.0 §4. */
const tiers: { name: LocalizedContent; text: LocalizedContent }[] = [
  {
    name: { en: "Remembered", fr: "Mémoire" },
    text: {
      en: "A name, a place, a source. Every documented fighter starts here, famous or not.",
      fr: "Un nom, un lieu, une source. Chaque combattant documenté commence ici, célèbre ou non.",
    },
  },
  {
    name: { en: "Honoured", fr: "Hommage" },
    text: {
      en: "Photographs, voices and family testimony, shared with permission.",
      fr: "Photographies, voix et témoignages familiaux, partagés avec autorisation.",
    },
  },
  {
    name: { en: "Featured", fr: "Récit" },
    text: {
      en: "A story of their own inside the game.",
      fr: "Une histoire qui leur est consacrée dans le jeu.",
    },
  },
  {
    name: { en: "Playable", fr: "Jouable" },
    text: {
      en: "Only with a written agreement from the fighter or their family.",
      fr: "Uniquement avec l'accord écrit du combattant ou de sa famille.",
    },
  },
];

export function LegendsView() {
  const { t, tx } = useLocale();
  const historical = publicFighters(fighters).filter((f) => f.generation === "HISTORICAL");
  return (
    <>
      <PageHeader
        title={t.legends.title}
        subtitle={tx({
          en: "A museum you can walk into from the game: regions, generations, mentors, memorials. It is not built yet. This is what it has to be.",
          fr: "Un musée où l'on entre depuis le jeu : régions, générations, mentors, mémoriaux. Il n'est pas encore construit. Voici ce qu'il doit être.",
        })}
      />
      <section className="section section-alt">
        <div className="shell">
          <h2 className="mb-10 max-w-3xl text-3xl uppercase md:text-5xl">
            {tx({ en: "Each generation hands it to the next", fr: "Chaque génération transmet à la suivante" })}
          </h2>
          <Torch />
        </div>
      </section>
      <section className="section">
        <div className="shell grid gap-6 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <h2 className="text-4xl uppercase md:text-6xl">{t.legends.freeTitle}</h2>
          <p className="prose-heritage max-w-content self-end">{t.legends.freeBody}</p>
        </div>
      </section>
      <section className="section section-alt">
        <div className="shell">
          <h2 className="max-w-3xl text-3xl uppercase md:text-5xl">
            {tx({ en: "No one needs to be famous to be remembered", fr: "Nul besoin d'être célèbre pour être retenu" })}
          </h2>
          <dl className="mt-10">
            {tiers.map((tier) => (
              <div
                key={tier.name.en}
                className="grid gap-2 border-t border-brand-ivory/20 py-6 md:grid-cols-[4fr_8fr]"
              >
                <dt className="font-display text-2xl uppercase text-brand-gold">{tx(tier.name)}</dt>
                <dd className="max-w-content text-lg text-brand-ivory/85">{tx(tier.text)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <h2 className="text-3xl uppercase md:text-4xl">
            {tx({ en: "The first two names", fr: "Les deux premiers noms" })}
          </h2>
          <p className="mb-8 mt-4 max-w-content text-lg text-brand-ivory/85">
            {tx({
              en: "Our register holds two historical fighters, known from a single article, without dates. Many more names live only in people's memory.",
              fr: "Notre registre compte deux combattants historiques, connus par un seul article, sans dates. Beaucoup d'autres noms ne vivent que dans les mémoires.",
            })}
          </p>
          <FighterLedger fighters={historical} />
          <div className="mt-10">
            <LinkButton href="/community/submit-fighter">{t.home.ctaNominate}</LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
