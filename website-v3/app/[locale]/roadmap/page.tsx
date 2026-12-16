import Link from "next/link";
import { DevlogList } from "@/components/sections";
import { PageIntro, PlatformList } from "@/components/ui";
import { getCopy } from "@/content/copy";
import { devlog } from "@/content/devlog";
import { href } from "@/lib/i18n";
import { readLocale, type LocaleParams } from "@/lib/params";
import { pageMeta } from "@/lib/site";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { roadmap } = getCopy(locale);
  return pageMeta(locale, "/roadmap", roadmap.title, roadmap.description);
}

export default async function RoadmapPage({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { roadmap } = getCopy(locale);
  return (
    <>
      <PageIntro title={roadmap.headline} lead={roadmap.lead} />
      <section className="wrap">
        <h2 className="sr-only">{roadmap.title}</h2>
        <ol className="road">
          {roadmap.steps.map((step) => (
            <li key={step.title} data-state={step.state}>
              <span>{roadmap.states[step.state as keyof typeof roadmap.states]}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="on-deep">
        <div className="wrap section">
          <h2>{roadmap.platforms}</h2>
          <PlatformList locale={locale} />
        </div>
      </section>
      <section className="wrap section">
        <h2>{roadmap.entries}</h2>
        <DevlogList entries={devlog} locale={locale} level={3} />
        <p className="section-foot">
          <Link className="text-link" href={href(locale, "/news")}>
            {roadmap.allEntries}
          </Link>
        </p>
      </section>
    </>
  );
}
