import Link from "next/link";
import { notFound } from "next/navigation";
import { ConceptImage } from "@/components/ui";
import { arenas, findArena, type Arena } from "@/content/arenas";
import { getCopy } from "@/content/copy";
import { characters } from "@/content/fighters";
import { href } from "@/lib/i18n";
import { readLocale, type SlugParams } from "@/lib/params";
import { pageMeta } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => arenas.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: SlugParams) {
  const locale = await readLocale(params);
  const arena = findArena((await params).slug);
  if (!arena) notFound();
  return pageMeta(
    locale,
    `/arenas/${arena.slug}`,
    `${arena.name[locale]}, ${arena.side[locale]}`,
    `${arena.mood[locale]} ${getCopy(locale).arenas.venueValue}.`,
  );
}

export default async function ArenaPage({ params }: SlugParams) {
  const locale = await readLocale(params);
  const arena = findArena((await params).slug);
  if (!arena) notFound();
  const copy = getCopy(locale);
  const text = copy.arenas;
  const index = arenas.indexOf(arena);
  const residents = characters.filter((character) => character.arena === arena.slug);
  const degrees = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(arena.latitude);
  const step = (target: Arena | undefined, label: string) =>
    target && (
      <Link href={href(locale, `/arenas/${target.slug}`)}>
        {label}: {target.name[locale]}
      </Link>
    );
  return (
    <article className="wrap arena">
      <p className="crumb">
        <Link href={href(locale, "/arenas")}>{text.back}</Link>
      </p>
      <header>
        <h1>{arena.name[locale]}</h1>
        <p className="lead">{arena.mood[locale]}</p>
      </header>
      {arena.art ? (
        <ConceptImage id={arena.art} locale={locale} sizes="(min-width: 60rem) 60vw, 100vw" priority />
      ) : (
        <div className="no-art">
          <p aria-hidden="true">{degrees}° S</p>
          <p>{text.noArt}</p>
        </div>
      )}
      <div className="arena-body">
        <dl className="facts">
          <div>
            <dt>{text.venue}</dt>
            <dd>{text.venueValue}</dd>
          </div>
          <div>
            <dt>{text.reference}</dt>
            <dd>
              {arena.place}, {arena.side[locale]}
            </dd>
          </div>
          <div>
            <dt>{text.latitude}</dt>
            <dd>{degrees}° S</dd>
          </div>
        </dl>
        <div>
          <h2>{text.design}</h2>
          <p>{arena.design[locale]}</p>
          <h2>{text.sound}</h2>
          <p>{arena.sound[locale]}</p>
          <h2>{text.fighters}</h2>
          {residents.length ? (
            <ul className="plain">
              {residents.map((character) => (
                <li key={character.slug}>
                  <Link href={href(locale, `/fighters/${character.slug}`)}>{character.name[locale]}</Link>
                </li>
              ))}
            </ul>
          ) : (
            <p>{text.noFighters}</p>
          )}
          <p className="quiet">{text.note}</p>
        </div>
      </div>
      <nav className="pager" aria-label={text.title}>
        <span>{step(arenas[index - 1], text.north)}</span>
        <span>{step(arenas[index + 1], text.south)}</span>
      </nav>
    </article>
  );
}
