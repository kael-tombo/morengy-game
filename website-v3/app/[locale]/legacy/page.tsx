import Link from "next/link";
import { ConceptImage, PageIntro } from "@/components/ui";
import { getCopy } from "@/content/copy";
import { publishedLegacy, reading } from "@/content/legacy";
import { href } from "@/lib/i18n";
import { readLocale, type LocaleParams } from "@/lib/params";
import { pageMeta } from "@/lib/site";

// Permissions can expire, so the list is rebuilt at least every hour.
export const revalidate = 3600;

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { legacy } = getCopy(locale);
  return pageMeta(locale, "/legacy", legacy.title, legacy.description);
}

export default async function LegacyPage({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { legacy } = getCopy(locale);
  const profiles = publishedLegacy(locale);
  return (
    <div className="on-paper">
      <PageIntro title={legacy.headline} lead={legacy.lead} />
      <section className="wrap state-split">
        <ConceptImage id="hall-of-legends" locale={locale} sizes="(min-width: 60rem) 58vw, 100vw" priority />
        {profiles.length === 0 ? (
          <div>
            <h2>{legacy.emptyTitle}</h2>
            <p>{legacy.empty}</p>
          </div>
        ) : (
          <ul className="plain">
            {profiles.map((profile) => (
              <li key={profile.slug}>
                <Link href={href(locale, `/legacy/${profile.slug}`)}>{profile.name}</Link>
              </li>
            ))}
          </ul>
        )}
      </section>
      <section className="wrap section">
        <h2>{legacy.stepsTitle}</h2>
        <ol className="checks">
          {legacy.steps.map(([name, text]) => (
            <li key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <p>{legacy.after}</p>
      </section>
      <section className="wrap section split">
        <h2>{legacy.practiceTitle}</h2>
        <div>
          <p className="lead">{legacy.practice}</p>
          <h3>{legacy.reading}</h3>
          <ul className="plain">
            {reading.map((source) => (
              <li key={source.url}>
                <a href={source.url}>{source.title}</a> <span className="quiet">{source.by}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap section split">
        <h2>{legacy.contributeTitle}</h2>
        <div>
          <p className="lead">{legacy.contribute}</p>
          <p>
            <Link className="text-link" href={href(locale, "/contact")}>
              {legacy.contributeLink}
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
