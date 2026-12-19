import Link from "next/link";
import { getCopy } from "@/content/copy";
import { characters, statNames, type GameCharacter } from "@/content/fighters";
import { bodyState, drawBody } from "@/lib/body";
import { chalkRing } from "@/lib/chalk";
import { href, type Locale } from "@/lib/i18n";
import { FighterFigure } from "./fighter-figure";
import { FighterLab, type LabFighter } from "./fighter-lab";

/** Everything the site says about one invented fighter's body and numbers, in one language. */
export function labFighter(character: GameCharacter, locale: Locale): LabFighter {
  const copy = getCopy(locale);
  const { lab } = copy;
  const { height, weight, reach, southpaw } = character.body;
  const name = character.name[locale];
  return {
    slug: character.slug,
    name,
    style: copy.archetype[character.archetype],
    line: character.line[locale],
    link: href(locale, `/fighters/${character.slug}`),
    body: character.body,
    cloth: character.cloth,
    alt: lab.alt(name, height, weight, reach),
    heightText: `${height} cm`,
    reachText: `${lab.reach} ${reach} cm`,
    facts: [
      { label: lab.height, value: `${height} cm` },
      { label: lab.weight, value: `${weight} kg` },
      { label: lab.reach, value: `${reach} cm` },
      { label: lab.stance, value: southpaw ? lab.southpaw : lab.orthodox },
      { label: lab.health, value: String(character.health) },
      { label: lab.damage, value: character.damage.join(" / ") },
    ],
    stats: statNames.map((stat) => ({ label: lab.stats[stat], value: character.stats[stat] })),
  };
}

/** Same scale everywhere, so a row of portraits is also a height chart. */
export function FighterPortrait({ character, locale }: { character: GameCharacter; locale: Locale }) {
  const seed = 31 + characters.indexOf(character) * 8;
  return (
    <svg className="portrait" viewBox="-96 -188 192 208" role="img" aria-label={labFighter(character, locale).alt}>
      <path
        className="portrait-ring"
        d={chalkRing({ cx: 0, cy: -2, rx: 90, ry: 15, from: -80, to: 268, wobble: 1.6, seed })}
      />
      <g className="portrait-body">
        <FighterFigure figure={drawBody(bodyState(character.body, "guard"))} cloth={character.cloth} />
      </g>
    </svg>
  );
}

export function FighterRow({ characters: shown, locale }: { characters: GameCharacter[]; locale: Locale }) {
  const copy = getCopy(locale);
  return (
    <ul className="fighter-row">
      {shown.map((character) => (
        <li key={character.slug}>
          <div className="fighter-stage" data-cloth={character.cloth}>
            <FighterPortrait character={character} locale={locale} />
          </div>
          <h3>
            <Link href={href(locale, `/fighters/${character.slug}`)}>{character.name[locale]}</Link>
          </h3>
          <p className="fighter-style">{copy.archetype[character.archetype]}</p>
          <p>{character.line[locale]}</p>
        </li>
      ))}
    </ul>
  );
}

export const labRing = chalkRing({ cx: 0, cy: 0, rx: 100, ry: 16, from: -70, to: 280, wobble: 2, seed: 41 });

export function Lab({ locale }: { locale: Locale }) {
  const { lab } = getCopy(locale);
  const fighters = characters.map((character) => labFighter(character, locale));
  const { choose, pose, poses, compare, nobody, profile, unset, outline } = lab;
  const columns = fighters.map((fighter) => [...fighter.facts, ...fighter.stats]);
  return (
    <>
      <FighterLab
        ring={labRing}
        fighters={fighters}
        labels={{ choose, pose, poses, compare, nobody, profile, unset, outline }}
      />
      <p className="section-foot">{lab.note}</p>
      <details className="sheet">
        <summary>{lab.table}</summary>
        <div className="sheet-scroll" role="region" aria-label={lab.table} tabIndex={0}>
          <table>
            <thead>
              <tr>
                <td />
                {fighters.map((fighter) => (
                  <th key={fighter.slug} scope="col">
                    {fighter.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {columns[0]!.map(({ label }, row) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  {columns.map((column, i) => (
                    <td key={fighters[i]!.slug}>{column[row]!.value ?? unset}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </>
  );
}
