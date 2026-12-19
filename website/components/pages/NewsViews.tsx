"use client";

import Link from "next/link";
import { useLocale } from "@/lib/i18n";
import { formatPartialDate } from "@/lib/localize";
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

function ArticleList({ items }: { items: Article[] }) {
  const { tx, locale } = useLocale();
  return (
    <ul className="border-t border-brand-ivory/20">
      {items.map((article) => (
        <li key={article.id} className="border-b border-brand-ivory/20">
          <Link
            href={`/news/${article.slug}`}
            className="group grid gap-2 py-8 md:grid-cols-[3fr_9fr]"
          >
            <p className="text-brand-stone">
              <time dateTime={article.publishDate}>
                {formatPartialDate(article.publishDate, locale)}
              </time>
              <span className="block">{tx(CATEGORY[article.category])}</span>
            </p>
            <div>
              <h2 className="text-3xl group-hover:text-brand-gold">{tx(article.title)}</h2>
              <p className="mt-2 max-w-content text-lg text-brand-ivory/85">{tx(article.summary)}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function NewsView() {
  const { t } = useLocale();
  return (
    <>
      <PageHeader title={t.news.title} subtitle={t.news.sub} />
      <div className="shell section">
        <ArticleList items={articles} />
      </div>
    </>
  );
}

export function ArticleView({ article }: { article: Article }) {
  const { t, tx, locale } = useLocale();
  const related = article.relatedSlugs.flatMap((slug) => getArticle(slug) ?? []);
  return (
    <>
      <article className="shell pb-16 pt-10">
        <BackLink href="/news">{t.news.title}</BackLink>
        <header className="mt-6 max-w-4xl">
          <p className="text-brand-stone">
            <time dateTime={article.publishDate}>
              {formatPartialDate(article.publishDate, locale)}
            </time>
            , {tx(CATEGORY[article.category]).toLowerCase()}
          </p>
          <h1 className="mt-3 text-4xl md:text-6xl">{tx(article.title)}</h1>
          <p className="mt-5 max-w-content text-xl text-brand-ivory/85">{tx(article.summary)}</p>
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
          <ArticleList items={related} />
        </section>
      )}
    </>
  );
}
