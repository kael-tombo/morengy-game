import Link from "next/link";
import { notFound } from "next/navigation";
import { getCopy } from "@/content/copy";
import { commitUrl, devlog } from "@/content/devlog";
import { formatDate, href } from "@/lib/i18n";
import { readLocale, type SlugParams } from "@/lib/params";
import { pageMeta } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => devlog.map(({ slug }) => ({ slug }));

async function load({ params }: SlugParams) {
  const locale = await readLocale(params);
  const { slug } = await params;
  const entry = devlog.find((item) => item.slug === slug);
  if (!entry) notFound();
  return { locale, entry };
}

export async function generateMetadata(props: SlugParams) {
  const { locale, entry } = await load(props);
  return pageMeta(locale, `/news/${entry.slug}`, entry.title[locale], entry.summary[locale]);
}

export default async function DevlogPage(props: SlugParams) {
  const { locale, entry } = await load(props);
  const { news } = getCopy(locale);
  return (
    <article className="wrap reading">
      <p className="crumb">
        <Link href={href(locale, "/news")}>{news.back}</Link>
      </p>
      <h1>{entry.title[locale]}</h1>
      <p className="quiet">
        <time dateTime={entry.date}>{formatDate(entry.date, locale)}</time>
      </p>
      <p className="lead">{entry.summary[locale]}</p>
      {entry.body.map((paragraph) => (
        <p key={paragraph.en}>{paragraph[locale]}</p>
      ))}
      <p>
        <a className="text-link" href={commitUrl(entry.commit)}>
          {news.evidence}
        </a>
      </p>
    </article>
  );
}
