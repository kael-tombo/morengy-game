import Link from "next/link";
import { notFound } from "next/navigation";
import { FighterPortrait, labFighter } from "@/components/fighter-sections";
import { StatBars } from "@/components/stat-bars";
import { FootworkMark, Status } from "@/components/ui";
import { findArena } from "@/content/arenas";
import { getCopy } from "@/content/copy";
import { characters, findCharacter } from "@/content/fighters";
import { href } from "@/lib/i18n";
import { readLocale, type SlugParams } from "@/lib/params";
import { pageMeta } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => characters.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: SlugParams) {
  const locale = await readLocale(params);
  const character = findCharacter((await params).slug);
  if (!character) notFound();
  const label = getCopy(locale).fighters.fictional;
  return pageMeta(
    locale,
    `/fighters/${character.slug}`,
    character.name[locale],
    `${label}. ${character.line[locale]}`,
  );
}

export default async function FighterPage({ params }: SlugParams) {
  const locale = await readLocale(params);
  const character = findCharacter((await params).slug);
  if (!character) notFound();
  const copy = getCopy(locale);
  const text = copy.fighters;
  const index = characters.indexOf(character);
  const next = characters[(index + 1) % characters.length]!;
  const arena = findArena(character.arena);
  const numbers = labFighter(character, locale);
  return (
    <article className="wrap profile">
      <p className="crumb">
        <Link href={href(locale, "/fighters")}>{text.back}</Link>
      </p>
      <div className="profile-mark">
        <FighterPortrait character={character} locale={locale} />
        <FootworkMark steps={character.steps} seed={31 + index * 8} label={text.markAlt(character.name[locale])} />
        <p className="quiet">{text.noArt}</p>
      </div>
      <div className="profile-body">
        <h1>{character.name[locale]}</h1>
        <p className="lead">{character.line[locale]}</p>
        <p className="fiction">{text.fictional}</p>
        <dl className="facts">
          <div>
            <dt>{text.style}</dt>
            <dd>{copy.archetype[character.archetype]}</dd>
          </div>
          <div>
            <dt>{text.home}</dt>
            <dd>{character.region[locale]}</dd>
          </div>
          {numbers.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
          {arena && (
            <div>
              <dt>{text.arena}</dt>
              <dd>
                <Link href={href(locale, `/arenas/${arena.slug}`)}>{arena.name[locale]}</Link>
              </dd>
            </div>
          )}
          <div>
            <dt>{text.build}</dt>
            <dd>
              <Status status={character.build} locale={locale} />{" "}
              <a href={character.source}>{copy.readCode}</a>
            </dd>
          </div>
        </dl>
        <h2>{copy.lab.numbersTitle}</h2>
        <StatBars stats={numbers.stats} unset={copy.lab.unset} />
        <p className="quiet">{copy.lab.note}</p>
        <h2>{text.story}</h2>
        <p>{character.story[locale]}</p>
        <h2>{text.plan}</h2>
        <p>{character.plan[locale]}</p>
        <h2>{text.weakness}</h2>
        <p>{character.weakness[locale]}</p>
        <p className="quiet">
          {text.notReal} <Link href={href(locale, "/contact")}>{copy.footer.contact}</Link>
        </p>
        <p className="onward">
          <Link className="text-link" href={href(locale, `/fighters/${next.slug}`)}>
            {text.next}: {next.name[locale]}
          </Link>
        </p>
      </div>
    </article>
  );
}
