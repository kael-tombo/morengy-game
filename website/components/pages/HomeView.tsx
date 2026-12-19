"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { useLocale } from "@/lib/i18n";
import { BRAND } from "@/lib/brand";
import { formatPartialDate } from "@/lib/localize";
import { Exchange } from "@/components/motion/Exchange";
import { IslandMap } from "@/components/world/IslandMap";
import { Journey } from "@/components/world/Journey";
import { FighterLedger } from "@/components/fighters/FighterLedger";
import { LinkButton, TextLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { articles } from "@/data/news";
import { heritage } from "@/data/heritage";
import { fighters } from "@/data/fighters";
import { publicFighters } from "@/domain/validation";

/** A spread of regions, generations and disciplines, not a ranking. */
const FEATURED = ["lalin", "zamany", "serpagnol", "omar-bongo", "audrey-ny-oliva-razafindramanitra", "gou"];

export function HomeView() {
  const { t, tx, locale } = useLocale();
  const register = publicFighters(fighters);
  const featured = FEATURED.flatMap((slug) => register.filter((f) => f.slug === slug));
  const dispute = heritage.find((h) => h.id === "techniques");

  return (
    <>
      <section className="overflow-hidden border-b border-brand-ivory/15">
        <div className="shell grid items-center gap-12 py-12 md:py-16 lg:grid-cols-[7fr_5fr]">
          <div>
            <h1 className="hero-title text-brand-ivory">
              {t.home.heroTitle.split(/(?<=\.)\s+/).map((line, i) => (
                <span key={line} className="rise block" style={{ "--i": i } as CSSProperties}>
                  {line}{" "}
                </span>
              ))}
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-brand-ivory/85 md:text-xl">
              {tx({
                en: "A fighting game born in Madagascar, built to remember the people who step into the circle.",
                fr: "Un jeu de combat né à Madagascar, conçu pour se souvenir de celles et ceux qui entrent dans le cercle.",
                mg: "Lalao ady teraka teto Madagasikara, natao hahatsiarovana ireo miditra ao anaty faribolana.",
              })}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton href="/game">{t.home.ctaGame}</LinkButton>
              <LinkButton href="/fighters" variant="secondary">
                {t.home.ctaFighters}
              </LinkButton>
            </div>
            <p className="mt-8 max-w-xl border-l-2 border-brand-gold pl-4 text-brand-stone">
              {t.home.devStatus}
            </p>
          </div>
          <IslandMap className="mx-auto w-full max-w-[26rem]" />
        </div>
      </section>

      <section className="section">
        <div className="shell grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-20">
          <div>
            <h2 className="text-3xl uppercase md:text-5xl">{t.home.soulTitle}</h2>
            <p className="prose-heritage mt-6 max-w-content">{t.home.soulBody}</p>
          </div>
          <figure className="self-end">
            <blockquote lang="mg" className="font-serif text-3xl italic leading-snug text-brand-gold">
              {BRAND.heritageStatementMalagasy}
            </blockquote>
            <figcaption className="mt-4 text-brand-stone">
              {locale !== "mg" && (
                <span className="block text-brand-ivory/80">
                  {tx({
                    en: "Our heritage, for the generations to come.",
                    fr: "Notre héritage, pour les générations à venir.",
                  })}
                </span>
              )}
              <span className="text-sm">{t.meta.heritageReview}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section section-alt">
        <div className="shell">
          <SectionHeading title={t.home.featuredTitle} subtitle={t.home.featuredSub} />
          <FighterLedger fighters={featured} />
          <div className="mt-6">
            <TextLink href="/fighters">
              {tx({
                en: `See all ${register.length} records`,
                fr: `Voir les ${register.length} fiches`,
              })}
            </TextLink>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHeading
            title={t.home.gameplayTitle}
            subtitle={tx({
              en: "Every bout turns on the same six decisions. Rhythm, distance and breath matter more than memorised inputs.",
              fr: "Chaque combat repose sur les six mêmes décisions. Le rythme, la distance et le souffle comptent plus que les commandes apprises par cœur.",
            })}
          />
          <Exchange />
          <div className="mt-8">
            <TextLink href="/game">
              {tx({ en: "How the game is designed", fr: "Comment le jeu est conçu" })}
            </TextLink>
          </div>
        </div>
      </section>

      {dispute && (
        <section className="section section-alt">
          <div className="shell grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-20">
            <h2 className="text-4xl uppercase md:text-6xl">{tx(dispute.title)}</h2>
            <div>
              <p className="prose-heritage max-w-content">{tx(dispute.summary)}</p>
              <div className="mt-6">
                <TextLink href="/heritage">{t.home.ctaHeritage}</TextLink>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="shell">
          <SectionHeading
            title={tx({ en: "One island, many grounds", fr: "Une île, mille terrains" })}
            subtitle={tx({
              en: "The game is meant to cross the whole country. These are sketches of proposed arenas, not real fight venues.",
              fr: "Le jeu doit traverser tout le pays. Voici des esquisses d'arènes proposées, pas de vrais lieux de combat.",
            })}
          />
          <Journey />
          <div className="mt-6">
            <TextLink href="/game/arenas">
              {tx({ en: "See every proposed arena", fr: "Voir toutes les arènes proposées" })}
            </TextLink>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="shell grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-3xl uppercase md:text-4xl">{t.home.legendsTitle}</h2>
            <p className="mt-4 max-w-content text-lg leading-relaxed text-brand-ivory/85">
              {t.home.legendsBody}
            </p>
            <div className="mt-4">
              <TextLink href="/legends">{t.common.learnMore}</TextLink>
            </div>
          </div>
          <div>
            <h2 className="text-3xl uppercase md:text-4xl">{t.home.diasporaTitle}</h2>
            <p className="mt-4 max-w-content text-lg leading-relaxed text-brand-ivory/85">
              {t.home.diasporaBody}
            </p>
            <div className="mt-4">
              <TextLink href="/diaspora">{t.common.learnMore}</TextLink>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-brand-ivory/15 py-16 md:py-24">
        <div className="shell grid gap-10 lg:grid-cols-[4fr_8fr]">
          <div>
            <h2 className="text-3xl uppercase md:text-4xl">{t.news.title}</h2>
            <div className="mt-4">
              <TextLink href="/news">{t.common.viewAll}</TextLink>
            </div>
          </div>
          <ul className="border-t border-brand-ivory/20">
            {articles.slice(0, 3).map((article) => (
              <li key={article.id} className="border-b border-brand-ivory/20">
                <Link href={`/news/${article.slug}`} className="row-rule group block py-5">
                  <time dateTime={article.publishDate} className="text-sm text-brand-stone">
                    {formatPartialDate(article.publishDate, locale)}
                  </time>
                  <h3 className="mt-1 text-2xl group-hover:text-brand-gold">{tx(article.title)}</h3>
                  <p className="mt-1 text-brand-ivory/80">{tx(article.summary)}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-brand-red-earth text-brand-white">
        <div className="shell grid items-end gap-8 py-16 md:py-24 lg:grid-cols-[8fr_4fr]">
          <div>
            <h2 className="text-4xl uppercase md:text-6xl">{t.home.finalTitle}</h2>
            <p className="mt-5 max-w-content text-lg leading-relaxed">{t.home.communityBody}</p>
          </div>
          <div className="lg:justify-self-end">
            <LinkButton href="/community/submit-fighter" variant="onRed">
              {t.home.ctaNominate}
            </LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
