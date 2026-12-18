import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getArticleBySlug } from "@/data/news";
import { CATEGORY_LABELS, NewsCard } from "@/components/news/NewsCard";
import { formatDate } from "@/lib/utils";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Entry not found" };
  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: `/news/${article.slug}` },
    openGraph: {
      type: "article",
      publishedTime: article.publishDate,
      title: article.title,
      description: article.summary,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = articles
    .filter((a) => a.slug !== article.slug)
    .filter(
      (a) =>
        article.relatedArticleSlugs?.includes(a.slug) ??
        a.relatedArticleSlugs?.includes(article.slug)
    )
    .slice(0, 2);

  return (
    <div>
      <article>
        <header className="border-b border-moraingy-gold/15 bg-moraingy-deep">
          <div className="container-page py-20 md:py-28">
            <nav aria-label="Breadcrumb" className="text-xs text-moraingy-stone">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li>
                  <Link href="/news" className="transition-colors hover:text-moraingy-gold">
                    Development Journal
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-moraingy-ivory/70">
                  {CATEGORY_LABELS[article.category]}
                </li>
              </ol>
            </nav>
            <h1 className="mt-5 max-w-3xl text-4xl text-moraingy-ivory md:text-5xl">
              {article.title}
            </h1>
            <p className="mt-5 flex flex-wrap items-center gap-4 text-sm text-moraingy-stone">
              <time dateTime={article.publishDate}>
                {formatDate(article.publishDate)}
              </time>
              <span aria-hidden>·</span>
              <span>{article.author}</span>
              <span aria-hidden>·</span>
              <span className="font-semibold uppercase tracking-wider text-moraingy-gold">
                {CATEGORY_LABELS[article.category]}
              </span>
            </p>
          </div>
        </header>

        <div className="section bg-moraingy-obsidian">
          <div className="container-page max-w-3xl">
            <div className="prose-moraingy text-lg">
              {article.content.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {article.sourceReferences && article.sourceReferences.length > 0 && (
              <section className="mt-12 border-t border-moraingy-gold/10 pt-8">
                <h2 className="mb-4 font-display text-xl text-moraingy-ivory">
                  Sources
                </h2>
                <ul className="space-y-3">
                  {article.sourceReferences.map((source, i) => (
                    <li key={i} className="text-sm">
                      <a
                        href={source.reference}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-all text-moraingy-gold transition-colors hover:text-moraingy-ivory"
                      >
                        {source.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section border-t border-moraingy-gold/10 bg-moraingy-deep">
          <div className="container-page">
            <h2 className="mb-8 text-center font-display text-2xl text-moraingy-ivory">
              Related Entries
            </h2>
            <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
              {related.map((post) => (
                <NewsCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
