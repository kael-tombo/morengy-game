"use client";

import { useState, type CSSProperties } from "react";
import { OpenCircle } from "@/components/community/OpenCircle";
import { useLocale } from "@/lib/i18n";
import { BRAND_URLS } from "@/lib/brand";
import { PageHeader } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/Button";

/** Our records are being sourced: step 2 of 4 (index 1), not finished. */
const REACHED = 1;

export function CommunityView({ records }: { records: number }) {
  const { t, tx } = useLocale();
  const [active, setActive] = useState<number | null>(null);
  const paths = [
    {
      title: tx({ en: "Fighters and families", fr: "Combattants et familles" }),
      text: tx({
        en: "Nominate someone, correct a record, or ask for one to be taken down.",
        fr: "Proposez quelqu'un, corrigez une fiche ou demandez son retrait.",
      }),
      href: "/community/submit-fighter",
      action: t.community.submitTitle,
    },
    {
      title: tx({ en: "Practitioners and historians", fr: "Pratiquants et historiens" }),
      text: tx({
        en: "Our sources disagree on rules, techniques and dates. Tell us how it is done where you are.",
        fr: "Nos sources se contredisent sur les règles, les techniques et les dates. Dites-nous comment cela se pratique chez vous.",
      }),
      href: "/heritage",
      action: t.nav.heritage,
    },
    {
      title: tx({ en: "Malagasy speakers", fr: "Locuteurs du malgache" }),
      text: tx({
        en: "The Malagasy version of this site has not been reviewed by a linguist. It needs careful readers from every region.",
        fr: "La version malgache de ce site n'a pas été relue par un linguiste. Elle a besoin de lecteurs attentifs de chaque région.",
      }),
      href: "/contact",
      action: t.nav.contact,
    },
    {
      title: tx({ en: "Artists, musicians, developers", fr: "Artistes, musiciens, développeurs" }),
      text: tx({
        en: "The game has code but no characters, arenas, animation or music. The work is open on GitHub.",
        fr: "Le jeu a du code mais ni personnages, ni arènes, ni animations, ni musique. Le travail est ouvert sur GitHub.",
      }),
      href: BRAND_URLS.github,
      action: "GitHub",
    },
  ];
  const steps = [
    tx({ en: "You nominate a fighter, with whatever you know.", fr: "Vous proposez un combattant, avec ce que vous savez." }),
    tx({ en: "We look for sources and confirm who the person is.", fr: "Nous cherchons des sources et confirmons l'identité de la personne." }),
    tx({ en: "We ask the fighter or their family for permission.", fr: "Nous demandons l'autorisation au combattant ou à sa famille." }),
    tx({ en: "The record is published, with its sources and its gaps.", fr: "La fiche est publiée, avec ses sources et ses lacunes." }),
  ];
  return (
    <>
      <PageHeader
        title={t.community.title}
        subtitle={tx({
          en: "Most of this history has never been written down. It is held by people, and some of them are old.",
          fr: "L'essentiel de cette histoire n'a jamais été écrit. Elle est portée par des personnes, dont certaines sont âgées.",
        })}
      />
      <div className="shell section grid gap-12 lg:grid-cols-[7fr_6fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <OpenCircle names={paths.map((p) => p.title)} active={active} onActive={setActive} />
        </div>
        <ul>
          {paths.map((path, i) => (
            <li
              key={path.title}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="border-t border-brand-ivory/20 py-8 last:border-b"
            >
              <h2
                className={`text-2xl uppercase transition-colors duration-150 md:text-3xl ${
                  active === i ? "text-brand-gold" : ""
                }`}
              >
                {path.title}
              </h2>
              <div className="mt-3">
                <p className="max-w-content text-lg text-brand-ivory/85">{path.text}</p>
                <TextLink href={path.href}>{path.action}</TextLink>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <section className="section section-alt">
        <div className="shell">
          <h2 className="text-3xl uppercase md:text-5xl">
            {tx({ en: "How a name becomes a record", fr: "Comment un nom devient une fiche" })}
          </h2>
          <p className="mt-4 max-w-content text-brand-stone">
            {tx({
              en: "This is the process we are working towards. The current entries are research candidates drawn from public reports, and have not yet reached the permission step.",
              fr: "C'est le processus que nous visons. Les entrées actuelles sont des candidats à la recherche tirés de publications et n'ont pas encore atteint l'étape de l'autorisation.",
            })}
          </p>
          <ol data-reveal className="mt-12 grid md:grid-cols-4">
            {steps.map((step, i) => (
              <li
                key={step}
                className="step relative pb-10 pl-9 md:pb-0 md:pl-0 md:pr-6 md:pt-9"
                style={{ "--i": i, "--filled": i < REACHED ? 1 : i === REACHED ? 0.5 : 0 } as CSSProperties}
              >
                <span aria-hidden className="step-line" />
                <span aria-hidden className="step-line step-filled" />
                <span aria-hidden className={`step-mark ${i <= REACHED ? "bg-brand-gold" : "bg-brand-obsidian"}`} />
                <span className={`font-display text-3xl ${i <= REACHED ? "text-brand-gold" : "text-brand-stone"}`}>
                  {i + 1}
                </span>
                <p className="mt-2 text-lg">{step}</p>
                {i === REACHED && (
                  <p className="mt-3 border-l-2 border-brand-gold pl-3 text-brand-gold">
                    {tx({
                      en: `Our ${records} records are here.`,
                      fr: `Nos ${records} fiches en sont là.`,
                    })}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
