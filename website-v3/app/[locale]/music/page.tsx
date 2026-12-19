import Link from "next/link";
import { Rhythm } from "@/components/sections";
import { PageIntro } from "@/components/ui";
import { getCopy } from "@/content/copy";
import { musicians, ringsideSource, salegySource, sketches } from "@/content/music";
import { href } from "@/lib/i18n";
import { readLocale, type LocaleParams } from "@/lib/params";
import { pageMeta } from "@/lib/site";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { music } = getCopy(locale);
  return pageMeta(locale, "/music", music.title, music.description);
}

export default async function MusicPage({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { music: text, rhythmMaker } = getCopy(locale);
  return (
    <>
      <div className="on-gold">
        <PageIntro title={text.headline} lead={text.lead} />
        <section className="wrap page-end">
          <h2 className="sr-only">{text.playerTitle}</h2>
          <Rhythm locale={locale} />
          <p className="section-foot">{text.honest}</p>
          <p className="section-foot">
            <Link className="button" href={href(locale, "/music/create")}>
              {rhythmMaker.headline}
            </Link>
          </p>
        </section>
      </div>
      <section className="wrap section">
        <div className="section-head">
          <h2>{text.regionsTitle}</h2>
          <p className="lead">
            {text.regionsLead} <a href={salegySource.url}>{salegySource.by}</a>
          </p>
        </div>
        <ul className="regions">
          {sketches.map((sketch) => (
            <li key={sketch.id}>
              <h3>{sketch.region}</h3>
              <p>{sketch.note[locale]}</p>
              <a href={sketch.source.url}>{sketch.source.by}</a>
            </li>
          ))}
        </ul>
      </section>
      <section className="on-earth">
        <div className="wrap section split">
          <h2>{text.ringsideTitle}</h2>
          <div>
            <p className="lead">
              {text.ringside} <a href={ringsideSource.url}>{ringsideSource.by}</a>
            </p>
            <p>{text.ringsideCall}</p>
          </div>
        </div>
      </section>
      <section className="on-deep">
        <div className="wrap section split">
          <div>
            <h2>{text.listenTitle}</h2>
            <p className="lead">{text.listenLead}</p>
          </div>
          <ul className="musicians">
            {musicians.map((musician) => (
              <li key={musician.name}>
                <h3>{musician.name}</h3>
                <p>{musician.text[locale]}</p>
                <a href={musician.source.url}>{musician.source.by}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="on-forest">
        <div className="wrap section join">
          <h2>{text.nextTitle}</h2>
          <p className="lead">{text.next}</p>
        </div>
      </section>
    </>
  );
}
