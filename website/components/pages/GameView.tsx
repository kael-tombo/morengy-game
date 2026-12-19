"use client";

import { useLocale } from "@/lib/i18n";
import { PageHeader, SectionHeading } from "@/components/ui/SectionHeading";
import { StatusPill } from "@/components/ui/StatusPill";
import { LinkButton, TextLink } from "@/components/ui/Button";
import { combatLoop, features, modes, rulesets } from "@/data/game";
import { arenas } from "@/data/arenas";
import type { LocalizedContent } from "@/types";

const TIERS: { tier: string; label: LocalizedContent }[] = [
  { tier: "P0", label: { en: "Built first", fr: "En premier" } },
  { tier: "P1", label: { en: "Then", fr: "Ensuite" } },
  { tier: "P2", label: { en: "Later", fr: "Plus tard" } },
  { tier: "P3", label: { en: "Long term", fr: "À long terme" } },
];

export function GameView() {
  const { t, tx } = useLocale();
  return (
    <>
      <PageHeader
        title={t.game.title}
        subtitle={tx({
          en: "Two fighters, a circle, a drum. MORAINGY is designed to be a good fighting game first, because a game nobody enjoys preserves nothing.",
          fr: "Deux combattants, un cercle, un tambour. MORAINGY veut d'abord être un bon jeu de combat, car un jeu que personne n'aime ne préserve rien.",
        })}
      >
        <p className="mt-6 max-w-content border-l-2 border-brand-gold pl-4 text-brand-stone">
          {t.home.devStatus}
        </p>
      </PageHeader>

      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <h2 className="text-3xl uppercase md:text-5xl">
              {tx({ en: "One exchange at a time", fr: "Un échange à la fois" })}
            </h2>
            <p className="mt-5 max-w-content text-lg leading-relaxed text-brand-ivory/85">
              {tx({
                en: "Stamina is the real opponent. Swing without reading the distance and you will be out of breath when the counter comes.",
                fr: "L'endurance est le véritable adversaire. Frappez sans lire la distance et vous serez à bout de souffle quand viendra le contre.",
              })}
            </p>
          </div>
          <ol className="border-t border-brand-ivory/20">
            {combatLoop.map(({ step, detail }, i) => (
              <li
                key={step.en}
                className="grid grid-cols-[2rem_1fr] items-baseline gap-x-4 border-b border-brand-ivory/20 py-4 sm:grid-cols-[2rem_12rem_1fr]"
              >
                <span className="text-brand-stone">{i + 1}</span>
                <h3 className="text-2xl uppercase">{tx(step)}</h3>
                <p className="col-start-2 text-brand-ivory/80 sm:col-start-3">{tx(detail)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-alt">
        <div className="shell">
          <SectionHeading
            title={tx({ en: "Three ways to set the rules", fr: "Trois façons de fixer les règles" })}
            subtitle={tx({
              en: "Moraingy is not fought the same way everywhere. One combat system carries different rulesets.",
              fr: "Le moraingy ne se pratique pas partout de la même manière. Un même système de combat porte des règles différentes.",
            })}
          />
          <dl>
            {rulesets.map((rule) => (
              <div
                key={rule.name.en}
                className="grid gap-2 border-t border-brand-ivory/20 py-6 md:grid-cols-[4fr_8fr]"
              >
                <dt className="font-display text-2xl uppercase text-brand-gold">{tx(rule.name)}</dt>
                <dd className="max-w-content text-lg text-brand-ivory/85">{tx(rule.description)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHeading
            title={t.game.modesTitle}
            subtitle={tx({
              en: "Planned modes, in the order they would be built. None is playable yet.",
              fr: "Modes prévus, dans leur ordre de réalisation. Aucun n'est encore jouable.",
            })}
          />
          {TIERS.map(({ tier, label }) => (
            <div
              key={tier}
              className="grid gap-6 border-t border-brand-ivory/20 py-8 md:grid-cols-[3fr_9fr]"
            >
              <p className="text-brand-stone">{tx(label)}</p>
              <ul className="grid gap-8 sm:grid-cols-2">
                {modes
                  .filter((m) => m.tier === tier)
                  .map((mode) => (
                    <li key={mode.id}>
                      <h3 className="text-2xl uppercase">{tx(mode.name)}</h3>
                      <p className="mt-2 max-w-md text-brand-ivory/80">{tx(mode.description)}</p>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-alt" id="status">
        <div className="shell">
          <SectionHeading
            title={t.game.featuresTitle}
            subtitle={tx({
              en: "“In development” here means the code is written but has never run in a built game.",
              fr: "« En développement » signifie ici que le code est écrit mais n'a jamais tourné dans un jeu compilé.",
            })}
          />
          <ul className="border-t border-brand-ivory/20">
            {features.map((feature) => (
              <li
                key={feature.id}
                className="grid gap-x-6 gap-y-2 border-b border-brand-ivory/20 py-5 md:grid-cols-12"
              >
                <h3 className="text-xl md:col-span-4">{tx(feature.name)}</h3>
                <div className="md:col-span-5">
                  <p className="text-brand-ivory/85">{tx(feature.description)}</p>
                  <p className="mt-1 break-words text-sm text-brand-stone">{feature.evidence}</p>
                </div>
                <div className="md:col-span-3">
                  <StatusPill status={feature.status} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="shell grid gap-10 lg:grid-cols-[6fr_6fr] lg:gap-20">
          <div>
            <h2 className="text-3xl uppercase md:text-5xl">{t.game.arenasTitle}</h2>
            <p className="mt-5 max-w-content text-lg text-brand-ivory/85">{t.game.arenasSub}</p>
            <div className="mt-6 flex flex-wrap gap-x-8">
              <TextLink href="/game/arenas">
                {tx({
                  en: `See the ${arenas.length} proposals`,
                  fr: `Voir les ${arenas.length} propositions`,
                })}
              </TextLink>
              <TextLink href="/faq">{t.game.faqTitle}</TextLink>
            </div>
          </div>
          <div className="self-end lg:justify-self-end">
            <LinkButton href="/waitlist">{t.nav.waitlist}</LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
