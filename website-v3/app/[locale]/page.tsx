import Link from "next/link";
import { FighterRow } from "@/components/fighter-sections";
import { ArenaSpine, CombatLoop, DevlogList, Rhythm } from "@/components/sections";
import { ConceptImage } from "@/components/ui";
import { getCopy } from "@/content/copy";
import { devlog } from "@/content/devlog";
import { characters } from "@/content/fighters";
import { platforms } from "@/content/game";
import { register } from "@/content/register";
import { chalkRing } from "@/lib/chalk";
import { href } from "@/lib/i18n";
import { readLocale, type LocaleParams } from "@/lib/params";
import { pageMeta } from "@/lib/site";

export const revalidate = 3600;

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { home } = getCopy(locale);
  return { ...pageMeta(locale, "/", home.title, home.description), title: { absolute: home.title } };
}

// Continues the ring painted in the concept art beyond the edge of the picture.
const heroRing = { cx: 430, cy: 470, rx: 523, ry: 123, from: -40.8, to: 214.7, wobble: 4 };

// Specks of ground along the ring. They are kicked up once, then settle.
const dust = Array.from({ length: 26 }, (_, i) => {
  const angle = (i / 26) * Math.PI * 1.35 - 0.15;
  return [
    Math.round(430 + (505 + ((i * 37) % 40)) * Math.cos(angle)),
    Math.round(470 + (118 + ((i * 23) % 26)) * Math.sin(angle)),
    1.5 + ((i * 7) % 5) * 0.6,
  ] as const;
});

export default async function Home({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const copy = getCopy(locale);
  const { home } = copy;
  const to = (path: string) => href(locale, path);
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>
            {home.headline.map((line) => (
              <span key={line}>{line} </span>
            ))}
          </h1>
          <p className="lead">{home.lead}</p>
          <div className="actions">
            <Link className="button" href={to("/game")}>
              {home.primary}
            </Link>
            <Link className="text-link" href={to("/legacy")}>
              {home.secondary}
            </Link>
          </div>
        </div>
        <div className="hero-stage">
          <ConceptImage id="coastal-combat" locale={locale} sizes="(min-width: 60rem) 62vw, 100vw" priority />
          <svg className="hero-ring" viewBox="0 0 826 460" aria-hidden="true">
            <path pathLength={1} d={chalkRing({ ...heroRing, seed: 5 })} />
            <path pathLength={1} d={chalkRing({ ...heroRing, rx: 520, ry: 120, seed: 19 })} />
            <g className="hero-dust">
              {dust.map(([cx, cy, r], i) => (
                <circle key={i} cx={cx} cy={cy} r={r} style={{ "--i": i } as React.CSSProperties} />
              ))}
            </g>
          </svg>
          <div className="hero-state">
            <p>{home.state}</p>
            <p>{home.targets}</p>
          </div>
        </div>
      </section>

      <section className="on-earth">
        <div className="wrap section">
          <div className="section-head">
            <h2>{home.combatTitle}</h2>
            <p className="lead">{home.combatLead}</p>
          </div>
          <CombatLoop locale={locale} />
          <p className="section-foot">
            {home.combatNote}{" "}
            <Link className="text-link" href={to("/game")}>
              {home.combatLink}
            </Link>
          </p>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>{home.fightersTitle}</h2>
          <p className="lead">{home.fightersLead}</p>
        </div>
        <FighterRow characters={characters} locale={locale} />
        <p className="section-foot">
          <Link className="text-link" href={to("/fighters")}>
            {home.fightersLink}
          </Link>
        </p>
      </section>

      <section className="on-deep">
        <div className="wrap section island">
          <div className="island-copy">
            <h2>{home.arenasTitle}</h2>
            <p className="lead">{home.arenasLead}</p>
            <p>
              <Link className="text-link" href={to("/arenas")}>
                {home.arenasLink}
              </Link>
            </p>
          </div>
          <ArenaSpine locale={locale} />
          <div className="island-art">
            <ConceptImage id="highlands-arena" locale={locale} sizes="(min-width: 60rem) 40vw, 100vw" />
            <ConceptImage id="southern-arena" locale={locale} sizes="(min-width: 60rem) 40vw, 100vw" />
          </div>
        </div>
      </section>

      <section className="on-gold">
        <div className="wrap section">
          <div className="section-head">
            <h2>{home.musicTitle}</h2>
            <p className="lead">{home.musicLead}</p>
          </div>
          <Rhythm locale={locale} />
          <p className="section-foot">
            {home.musicNote}{" "}
            <Link className="text-link" href={to("/music")}>
              {home.musicLink}
            </Link>
          </p>
        </div>
      </section>

      <section className="on-paper">
        <div className="wrap section remembrance">
          <h2>{home.legacyTitle}</h2>
          <div>
            <p className="lead">{home.legacyLead}</p>
            <p className="tally">
              {home.legacyCount}: <strong>{register.length}</strong>
            </p>
            <p>
              <Link className="text-link" href={to("/legacy/register")}>
                {home.legacyLink}
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>{home.devTitle}</h2>
          <p className="lead">{home.devLead}</p>
        </div>
        <div className="ledger">
          <div>
            <h3>{home.devExists}</h3>
            <ul className="done">{home.exists.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div>
            <h3>{home.devMissing}</h3>
            <ul className="missing">{home.missing.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div>
            <h3>{copy.roadmap.platforms}</h3>
            <dl>
              {platforms.map((platform) => (
                <div key={platform.id}>
                  <dt>{platform.name}</dt>
                  <dd>{copy.platformStatus[platform.status]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <p className="section-foot">
          <Link className="text-link" href={to("/roadmap")}>
            {home.devLink}
          </Link>
        </p>
        <h3 className="latest">{home.latest}</h3>
        <DevlogList entries={devlog.slice(0, 2)} locale={locale} level={3} />
      </section>

      <section className="on-forest">
        <div className="wrap section join">
          <h2>{home.joinTitle}</h2>
          <div>
            <p className="lead">{home.joinLead}</p>
            <div className="actions">
              <Link className="button" href={to("/waitlist")}>
                {home.joinPrimary}
              </Link>
              <Link className="text-link" href={to("/news")}>
                {home.joinSecondary}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
