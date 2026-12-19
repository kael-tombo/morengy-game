import Link from "next/link";
import { CombatLoop } from "@/components/sections";
import { ConceptImage, PageIntro, PlatformList, Status } from "@/components/ui";
import { getCopy } from "@/content/copy";
import { controls, controlsSource, modes, type Mode } from "@/content/game";
import { href } from "@/lib/i18n";
import { readLocale, type LocaleParams } from "@/lib/params";
import { pageMeta } from "@/lib/site";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { game } = getCopy(locale);
  return pageMeta(locale, "/game", game.title, game.description);
}

export default async function GamePage({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const copy = getCopy(locale);
  const { game } = copy;
  const list = (items: Mode[]) => (
    <ul className="modes">
      {items.map((mode) => (
        <li key={mode.id}>
          <h4>{mode.name[locale]}</h4>
          <p>{mode.text[locale]}</p>
          <p>
            <Status status={mode.status} locale={locale} />{" "}
            {mode.status !== "planned" && (
              <a href={mode.source}>
                {copy.readCode}
                <span className="sr-only">: {mode.name[locale]}</span>
              </a>
            )}
          </p>
        </li>
      ))}
    </ul>
  );
  return (
    <>
      <PageIntro title={game.headline} lead={game.lead}>
        <nav className="anchors" aria-label={game.title}>
          <a href="#combat">{game.combat}</a>
          <a href="#modes">{game.modes}</a>
          <a href="#controls">{game.controls}</a>
          <a href="#progression">{game.progression}</a>
          <a href="#platforms">{game.platforms}</a>
        </nav>
      </PageIntro>
      <section className="wrap state-split">
        <ConceptImage id="coastal-combat" locale={locale} sizes="(min-width: 60rem) 58vw, 100vw" priority />
        <div>
          <h2>{game.stateTitle}</h2>
          <p>{game.state}</p>
          <p className="quiet">{game.conceptVsReal}</p>
        </div>
      </section>
      <section id="combat" className="on-earth">
        <div className="wrap section">
          <div className="section-head">
            <h2>{game.combat}</h2>
            <p className="lead">{game.combatLead}</p>
          </div>
          <CombatLoop locale={locale} />
          <p className="section-foot">
            {copy.home.combatNote}{" "}
            <Link className="text-link" href={href(locale, "/ring")}>
              {copy.ring.link}
            </Link>
          </p>
        </div>
      </section>
      <section id="modes" className="wrap section">
        <h2>{game.modes}</h2>
        <h3 className="group-title">{game.foundersModes}</h3>
        {list(modes.filter((mode) => mode.founders))}
        <h3 className="group-title">{game.laterModes}</h3>
        {list(modes.filter((mode) => !mode.founders))}
      </section>
      <section id="controls" className="on-deep">
        <div className="wrap section split">
          <div>
            <h2>{game.controls}</h2>
            <p>{game.controlsLead}</p>
            <p>
              <a href={controlsSource}>{copy.readCode}</a>
            </p>
          </div>
          <table className="keys">
            <thead>
              <tr>
                <th scope="col">{game.key}</th>
                <th scope="col">{game.action}</th>
              </tr>
            </thead>
            <tbody>
              {controls.map((control) => (
                <tr key={control.key}>
                  <td>
                    <kbd>{control.key}</kbd>
                  </td>
                  <td>{control.action[locale]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section id="progression" className="wrap section split">
        <h2>{game.progression}</h2>
        <p className="lead">{game.progressionText}</p>
      </section>
      <section id="platforms" className="wrap section">
        <div className="section-head">
          <h2>{game.platforms}</h2>
          <p className="lead">{game.platformsLead}</p>
        </div>
        <PlatformList locale={locale} />
      </section>
    </>
  );
}
