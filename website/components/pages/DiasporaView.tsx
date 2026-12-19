"use client";

import { useLocale } from "@/lib/i18n";
import { DiasporaRoutes } from "@/components/world/DiasporaRoutes";
import { PageHeader } from "@/components/ui/SectionHeading";
import { SourceList } from "@/components/ui/SourceList";
import { LinkButton } from "@/components/ui/Button";
import type { LocalizedContent } from "@/types";

const plans: { title: LocalizedContent; text: LocalizedContent }[] = [
  {
    title: { en: "Play together at home", fr: "Jouer ensemble à la maison" },
    text: {
      en: "Local two-player fights, and a family-friendly way through the heritage content.",
      fr: "Des combats à deux sur le même appareil, et un parcours patrimonial adapté aux familles.",
    },
  },
  {
    title: { en: "Hear the language", fr: "Entendre la langue" },
    text: {
      en: "Malagasy first, with French and English alongside, subtitles, a glossary and spoken pronunciation.",
      fr: "Le malgache d'abord, avec le français et l'anglais, des sous-titres, un glossaire et la prononciation audio.",
    },
  },
  {
    title: { en: "Bring your memory", fr: "Apporter votre mémoire" },
    text: {
      en: "A grandfather's nickname, a village, a drum pattern. Reviewed, credited, never published without you.",
      fr: "Le surnom d'un grand-père, un village, un rythme de tambour. Relu, crédité, jamais publié sans vous.",
    },
  },
];

export function DiasporaView() {
  const { t, tx } = useLocale();
  return (
    <>
      <PageHeader
        title={t.diaspora.title}
        subtitle={tx({
          en: "For children born far from the island, for mixed families, for fighters who left, and for anyone who still answers when someone calls out in Malagasy.",
          fr: "Pour les enfants nés loin de l'île, les familles mixtes, les combattants partis ailleurs, et tous ceux qui répondent encore quand on les appelle en malgache.",
        })}
      />
      <section className="section">
        <div className="shell grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-3xl uppercase md:text-5xl">
              {tx({ en: "The tradition already travels", fr: "La tradition voyage déjà" })}
            </h2>
            <p className="prose-heritage mt-6 max-w-content">
              {tx({
                en: "L'Express de Madagascar reported in 2025 that moraingy is practised or shown wherever Malagasy people live: France, Réunion, the Comoros, Mayotte, the United States. In September 2025, fighters from Sambava met opponents from Mayotte at Morengy International.",
                fr: "L'Express de Madagascar rapportait en 2025 que le moraingy est pratiqué ou présenté là où vivent des Malgaches : en France, à La Réunion, aux Comores, à Mayotte, aux États-Unis. En septembre 2025, des combattants de Sambava ont affronté des adversaires de Mayotte au Morengy International.",
              })}
            </p>
            <p className="prose-heritage mt-5 max-w-content">
              {tx({
                en: "On Réunion, moring carries an older and harder memory: people brought there in slavery kept the art alive.",
                fr: "À La Réunion, le moring porte une mémoire plus ancienne et plus dure : des personnes amenées en esclavage ont gardé cet art vivant.",
              })}
            </p>
          </div>
          <div className="space-y-10">
            <DiasporaRoutes />
            <div>
            <h3 className="text-xl uppercase">{t.common.sourcesLabel}</h3>
            <SourceList items={[{ id: "S04" }, { id: "S15" }]} />
            </div>
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="shell">
          <h2 className="text-3xl uppercase md:text-5xl">
            {tx({ en: "What we plan to build for you", fr: "Ce que nous voulons construire pour vous" })}
          </h2>
          <dl className="mt-10">
            {plans.map((plan) => (
              <div
                key={plan.title.en}
                className="grid gap-2 border-t border-brand-ivory/20 py-6 md:grid-cols-[4fr_8fr]"
              >
                <dt className="font-display text-2xl uppercase text-brand-gold">{tx(plan.title)}</dt>
                <dd className="max-w-content text-lg text-brand-ivory/85">{tx(plan.text)}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8">
            <LinkButton href="/community">{t.home.ctaCommunity}</LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
