"use client";

import type { ReactNode } from "react";
import { useLocale } from "@/lib/i18n";
import { BRAND_URLS } from "@/lib/brand";
import { PageHeader } from "@/components/ui/SectionHeading";
import { LinkButton, TextLink } from "@/components/ui/Button";
import { faq } from "@/data/faq";

/** Two-column text section shared by the informational pages. */
function Entry({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-brand-ivory/20 py-10 md:grid-cols-[4fr_8fr]">
      <h2 className="text-2xl uppercase">{title}</h2>
      <div className="max-w-content space-y-4 text-lg leading-relaxed text-brand-ivory/85">
        {children}
      </div>
    </section>
  );
}

export function AboutView() {
  const { t, tx } = useLocale();
  return (
    <>
      <PageHeader title={t.about.title} subtitle={t.home.soulBody} />
      <div className="shell section">
        <Entry title={tx({ en: "Where it started", fr: "Le point de départ" })}>
          <p>
            {tx({
              en: "Armand Judicael Ratombotiana started the project in 2025 as a game about the fighters of northern Madagascar, the old ones and the young ones. In December 2026 it became a national project.",
              fr: "Armand Judicael Ratombotiana a lancé le projet en 2025 : un jeu sur les combattants du nord de Madagascar, les anciens comme les jeunes. En décembre 2026, il est devenu un projet national.",
            })}
          </p>
        </Entry>
        <Entry title={tx({ en: "What we will not do", fr: "Ce que nous ne ferons pas" })}>
          <p>
            {tx({
              en: "Invent a biography. Recreate a real face or voice without permission. Sell an advantage in a fight. Charge for someone's memory. Claim to own a tradition that belongs to the Malagasy people.",
              fr: "Inventer une biographie. Recréer un visage ou une voix réels sans autorisation. Vendre un avantage en combat. Faire payer la mémoire de quelqu'un. Prétendre posséder une tradition qui appartient au peuple malgache.",
            })}
          </p>
        </Entry>
        <Entry title={tx({ en: "The name", fr: "Le nom" })}>
          <p>
            {tx({
              en: "Public pages use MORAINGY. The project's files still use MORENGY, its first name. Both spellings are in use, and the final choice is open.",
              fr: "Les pages publiques utilisent MORAINGY. Les fichiers du projet gardent MORENGY, son premier nom. Les deux orthographes existent et le choix final reste ouvert.",
            })}
          </p>
        </Entry>
        <div className="flex flex-wrap gap-x-8 border-t border-brand-ivory/20 pt-6">
          <TextLink href="/roadmap">{t.roadmap.title}</TextLink>
          <TextLink href="/credits">{t.credits.title}</TextLink>
        </div>
      </div>
    </>
  );
}

export function FaqView() {
  const { t, tx } = useLocale();
  return (
    <>
      <PageHeader title={t.faq.title} />
      <div className="shell py-8 md:py-12">
        {faq.map((item) => (
          <section
            key={item.id}
            id={item.id}
            className="grid scroll-mt-20 gap-3 border-b border-brand-ivory/20 py-8 last:border-b-0 md:grid-cols-[5fr_7fr] md:gap-10"
          >
            <h2 className="text-2xl">{tx(item.q)}</h2>
            <p className="max-w-content text-lg leading-relaxed text-brand-ivory/85">{tx(item.a)}</p>
          </section>
        ))}
      </div>
    </>
  );
}

export function CreditsView() {
  const { t, tx } = useLocale();
  return (
    <>
      <PageHeader title={t.credits.title} subtitle={t.credits.sub} />
      <div className="shell section">
        <Entry title="Armand Judicael Ratombotiana">
          <p>{tx({ en: "Founder and game developer.", fr: "Fondateur et développeur du jeu." })}</p>
        </Entry>
        <Entry title={tx({ en: "Research", fr: "Recherche" })}>
          <p>
            {tx({
              en: "The register rests on the work of Malagasy and regional journalists, photographers and historians. Each record and region names its sources.",
              fr: "Le registre repose sur le travail de journalistes, photographes et historiens malgaches et de la région. Chaque fiche et chaque zone cite ses sources.",
            })}
          </p>
        </Entry>
        <Entry title={tx({ en: "Tools", fr: "Outils" })}>
          <p>
            {tx({
              en: "AI assistants are used to help write code and draft text for this project. They are not a source: no biography, photograph or record here is generated.",
              fr: "Des assistants d'IA aident à écrire le code et à rédiger des textes pour ce projet. Ils ne sont pas une source : aucune biographie, photographie ou fiche n'est générée.",
            })}
          </p>
          <p>
            {tx({
              en: "Typefaces: Oswald, Source Sans 3 and Source Serif 4, under the SIL Open Font License.",
              fr: "Caractères : Oswald, Source Sans 3 et Source Serif 4, sous licence SIL Open Font.",
            })}
          </p>
        </Entry>
      </div>
    </>
  );
}

export function LegalView() {
  const { t, tx } = useLocale();
  return (
    <>
      <PageHeader title={t.legal.title} />
      <div className="shell section">
        <Entry title={tx({ en: "What this site stores", fr: "Ce que ce site conserve" })}>
          <p>
            {tx({
              en: "Your language choice, in your own browser. There are no accounts, advertising or analytics in this site's code. The hosting provider may keep technical access logs.",
              fr: "Votre choix de langue, dans votre propre navigateur. Le code du site ne contient ni compte, ni publicité, ni mesure d'audience. L'hébergeur peut conserver des journaux techniques d'accès.",
            })}
          </p>
        </Entry>
        <Entry title={tx({ en: "Messages and nominations", fr: "Messages et propositions" })}>
          <p>
            {tx({
              en: "Forms prepare text in your browser. The site does not receive it. If you continue to GitHub, what you post there is public and follows GitHub's own rules.",
              fr: "Les formulaires préparent un texte dans votre navigateur. Le site ne le reçoit pas. Si vous continuez sur GitHub, ce que vous y publiez est public et suit les règles de GitHub.",
            })}
          </p>
        </Entry>
        <Entry title={tx({ en: "People named here", fr: "Personnes citées" })}>
          <p>
            {tx({
              en: "Fighter records summarise public reports and link to them. Fighter pages ask search engines not to index them. Anyone named, or their family, can ask for a correction or removal.",
              fr: "Les fiches résument des publications et renvoient vers elles. Les pages des combattants demandent aux moteurs de recherche de ne pas les indexer. Toute personne citée, ou sa famille, peut demander une correction ou un retrait.",
            })}
          </p>
          <TextLink href="/contact">{t.nav.contact}</TextLink>
        </Entry>
        <Entry title={tx({ en: "Rights", fr: "Droits" })}>
          <p>
            {tx({
              en: "Listing a person grants the project no right to their name, likeness or voice. The project claims no ownership of Moraingy or any other cultural tradition.",
              fr: "Citer une personne ne donne au projet aucun droit sur son nom, son image ou sa voix. Le projet ne revendique aucune propriété sur le moraingy ni sur aucune tradition culturelle.",
            })}
          </p>
        </Entry>
      </div>
    </>
  );
}

export function AccessView() {
  const { t, tx } = useLocale();
  return (
    <>
      <PageHeader title={t.waitlist.title} subtitle={t.waitlist.sub}>
        <p className="mt-6 max-w-content text-lg text-brand-ivory/85">{t.waitlist.body}</p>
        <p className="mt-4 max-w-content text-lg text-brand-ivory/85">
          {tx({
            en: "There is no sign-up list either, because we could not write to you yet.",
            fr: "Il n'y a pas non plus de liste d'inscription, car nous ne pourrions pas encore vous écrire.",
          })}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton href="/news">{t.waitlist.follow}</LinkButton>
          <LinkButton href={BRAND_URLS.github} variant="secondary">
            GitHub
          </LinkButton>
        </div>
      </PageHeader>
    </>
  );
}

export function ContactIntro() {
  const { t } = useLocale();
  return <PageHeader title={t.contact.title} subtitle={t.contact.sub} />;
}

export function SubmitIntro() {
  const { t } = useLocale();
  return (
    <PageHeader title={t.submitFighter.title} subtitle={t.submitFighter.sub}>
      <p className="mt-4 max-w-content text-brand-stone">{t.submitFighter.notice}</p>
    </PageHeader>
  );
}

export function NotFoundView() {
  const { t } = useLocale();
  return (
    <PageHeader title={t.common.notFoundTitle} subtitle={t.common.notFoundBody}>
      <div className="mt-8">
        <LinkButton href="/">{t.common.backHome}</LinkButton>
      </div>
    </PageHeader>
  );
}
