"use client";

import { Fragment } from "react";
import Link from "next/link";
import { useLocale } from "@/lib/i18n";
import { formatPartialDate } from "@/lib/localize";
import { ArticleArt, hasArt } from "@/components/news/ArticleArt";
import { Road } from "@/components/motion/Road";
import { useTravel } from "@/components/motion/useNameMorph";
import { monthsBetween } from "@/domain/journal";
import { PageHeader } from "@/components/ui/SectionHeading";
import { BackLink } from "@/components/ui/Button";
import { articles, getArticle } from "@/data/news";
import type { Article, ArticleCategory, LocalizedContent } from "@/types";

const CATEGORY: Record<ArticleCategory, LocalizedContent> = {
  DEVELOPMENT: { en: "Development", fr: "Développement" },
  FIGHTER_RESEARCH: { en: "Fighter research", fr: "Recherche sur les combattants" },
  CULTURAL_RESEARCH: { en: "Cultural research", fr: "Recherche culturelle" },
  GAME_DESIGN: { en: "Game design", fr: "Conception du jeu" },
  TECHNICAL: { en: "Technical", fr: "Technique" },
  COMMUNITY: { en: "Community", fr: "Communauté" },
  ANNOUNCEMENT: { en: "Announcement", fr: "Annonce" },
};

function ArticleLink({ article }: { article: Article }) {
  const { tx, locale } = useLocale();
  const travel = useTravel();
  const href = `/news/${article.slug}`;
  return (
    <Link
      href={href}
      onClick={(e) => travel(e, href, `[data-article="${article.slug}"] [data-art]`)}
      className="group grid items-center gap-x-10 gap-y-5 md:grid-cols-[17rem_1fr]"
    >
      <span data-reveal className="block max-w-[20rem]">
        <span data-travels className="block">
          <ArticleArt slug={article.slug} className="w-full" />
        </span>
      </span>
      <span className="block">
        <span className="block text-brand-stone">
          <time dateTime={article.publishDate}>{formatPartialDate(article.publishDate, locale)}</time>
          , {tx(CATEGORY[article.category]).toLowerCase()}
        </span>
        <h2 className="mt-1 text-3xl transition-colors duration-150 group-hover:text-brand-gold">
          {tx(article.title)}
        </h2>
        <span className="mt-2 block max-w-content text-lg text-brand-ivory/85">{tx(article.summary)}</span>
      </span>
    </Link>
  );
}

/** Longer silences are shown, not hidden. */
const SILENCE_MONTHS = 2;

/** The journal as a road back in time, newest first. */
export function NewsView() {
  const { t, tx } = useLocale();
  return (
    <>
      <PageHeader title={t.news.title} subtitle={t.news.sub} />
      <div className="shell section">
        <Road follow>
          {articles.map((article, i) => {
            const older = articles[i + 1];
            const months = older ? monthsBetween(older.publishDate, article.publishDate) : 0;
            return (
              <Fragment key={article.id}>
                <li className="pb-16 last:pb-0">
                  <ArticleLink article={article} />
                </li>
                {months >= SILENCE_MONTHS && (
                  <li data-silence className="pb-28 pt-12 font-serif text-xl italic text-brand-stone">
                    {tx({
                      en: `${months} months without an entry`,
                      fr: `${months} mois sans entrée`,
                    })}
                  </li>
                )}
              </Fragment>
            );
          })}
        </Road>
      </div>
    </>
  );
}

export function ArticleView({ article }: { article: Article }) {
  const { t, tx, locale } = useLocale();
  const related = article.relatedSlugs.flatMap((slug) => getArticle(slug) ?? []);
  return (
    <>
      <article data-article={article.slug} className="shell pb-16 pt-10">
        <BackLink href="/news">{t.news.title}</BackLink>
        <header className="mt-6 grid items-center gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16">
          <div>
          <p className="text-brand-stone">
            <time dateTime={article.publishDate}>
              {formatPartialDate(article.publishDate, locale)}
            </time>
            , {tx(CATEGORY[article.category]).toLowerCase()}
          </p>
          <h1 className="mt-3 text-4xl md:text-6xl">{tx(article.title)}</h1>
          <p className="mt-5 max-w-content text-xl text-brand-ivory/85">{tx(article.summary)}</p>
          </div>
          {hasArt(article.slug) && (
            <div data-art className="max-w-xl">
              <ArticleArt slug={article.slug} className="w-full" />
            </div>
          )}
        </header>
        <div className="prose-heritage mt-10 max-w-content space-y-6">
          {article.paragraphs.map((p) => (
            <p key={p.en.slice(0, 40)}>{tx(p)}</p>
          ))}
        </div>
      </article>
      {related.length > 0 && (
        <section className="shell pb-20">
          <h2 className="mb-5 text-2xl uppercase">
            {tx({ en: "Keep reading", fr: "À lire aussi" })}
          </h2>
          <ul className="space-y-12 border-t border-brand-ivory/20 pt-10">
            {related.map((item) => (
              <li key={item.id}>
                <ArticleLink article={item} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
