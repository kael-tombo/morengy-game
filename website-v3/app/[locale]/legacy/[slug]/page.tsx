import Link from "next/link";
import { notFound } from "next/navigation";
import { getCopy } from "@/content/copy";
import { publishedLegacy } from "@/content/legacy";
import { formatDate, href } from "@/lib/i18n";
import { readLocale, type SlugParams } from "@/lib/params";
import { pageMeta } from "@/lib/site";

// Rendered on every request so a withdrawn permission takes effect at once.
export const dynamic = "force-dynamic";

async function load({ params }: SlugParams) {
  const locale = await readLocale(params);
  const { slug } = await params;
  const profile = publishedLegacy(locale).find((entry) => entry.slug === slug);
  if (!profile) notFound();
  return { locale, profile };
}

export async function generateMetadata(props: SlugParams) {
  const { locale, profile } = await load(props);
  return pageMeta(locale, `/legacy/${profile.slug}`, profile.name, profile.biography.slice(0, 155));
}

export default async function LegacyProfilePage(props: SlugParams) {
  const { locale, profile } = await load(props);
  const { legacy } = getCopy(locale);
  return (
    <div className="on-paper">
      <article className="wrap reading">
        <p className="crumb">
          <Link href={href(locale, "/legacy")}>{legacy.back}</Link>
        </p>
        <h1>{profile.name}</h1>
        <p>
          {legacy[profile.era]}
          {profile.region && `, ${profile.region}`}
        </p>
        <p>
          {profile.activity.state === "confirmed"
            ? `${legacy.activityKnown}: ${formatDate(profile.activity.eventDate, locale)}`
            : legacy.activityUnknown}
        </p>
        <p className="lead">{profile.biography}</p>
        <h2>{legacy.sources}</h2>
        <ul className="plain">
          {profile.sources.map((source) => (
            <li key={source.url}>
              <a href={source.url}>{source.citation}</a>
            </li>
          ))}
        </ul>
        <p className="quiet">
          {legacy.reviewed} {formatDate(profile.reviewedAt, locale)}.{" "}
          <Link href={href(locale, "/contact")}>{legacy.contributeLink}</Link>
        </p>
      </article>
    </div>
  );
}
