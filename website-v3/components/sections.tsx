import Link from "next/link";
import { arenas } from "@/content/arenas";
import { getCopy } from "@/content/copy";
import type { Devlog } from "@/content/devlog";
import type { GameCharacter } from "@/content/fighters";
import { loop } from "@/content/game";
import { chalkRing } from "@/lib/chalk";
import { formatDate, href, languages, type Locale } from "@/lib/i18n";
import { repoUrl } from "@/lib/site";
import { CombatRing } from "./combat-ring";
import { FootworkMark, Wordmark } from "./ui";

const ring = chalkRing({ cx: 200, cy: 200, rx: 188, from: -84, to: 270, wobble: 4, seed: 23 });

export function CombatLoop({ locale }: { locale: Locale }) {
  const { you, rival, ringAlt } = getCopy(locale).home;
  return (
    <CombatRing
      ring={ring}
      labels={{ you, rival, ringAlt }}
      phases={loop.map((phase) => ({
        id: phase.id,
        name: phase.name[locale],
        text: phase.text[locale],
        you: phase.you,
        rival: phase.rival,
      }))}
    />
  );
}

export function FighterRow({ characters, locale }: { characters: GameCharacter[]; locale: Locale }) {
  const copy = getCopy(locale);
  return (
    <ul className="fighter-row">
      {characters.map((character, index) => (
        <li key={character.slug} data-archetype={character.archetype}>
          <FootworkMark
            steps={character.steps}
            seed={31 + index * 8}
            label={copy.fighters.markAlt(character.name[locale])}
          />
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

const NORTH = 12.3;
const SOUTH = 25.6;

/** On wide screens each arena sits at its true relative latitude; on phones it is a plain list. */
export function ArenaSpine({ locale }: { locale: Locale }) {
  const degrees = new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  return (
    <ol className="spine">
      {arenas.map((arena) => (
        <li
          key={arena.slug}
          style={{ "--at": (arena.latitude - NORTH) / (SOUTH - NORTH) } as React.CSSProperties}
        >
          <Link href={href(locale, `/arenas/${arena.slug}`)}>{arena.name[locale]}</Link>
          <span>{arena.side[locale]}</span>
          <span className="spine-latitude">{degrees.format(arena.latitude)}° S</span>
        </li>
      ))}
    </ol>
  );
}

export function DevlogList({ entries, locale, level = 2 }: { entries: Devlog[]; locale: Locale; level?: 2 | 3 }) {
  const Heading = `h${level}` as const;
  return (
    <ul className="devlog">
      {entries.map((entry) => (
        <li key={entry.slug}>
          <time dateTime={entry.date}>{formatDate(entry.date, locale)}</time>
          <div>
            <Heading>
              <Link href={href(locale, `/news/${entry.slug}`)}>{entry.title[locale]}</Link>
            </Heading>
            <p>{entry.summary[locale]}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  const explore = [
    ["/game", copy.nav.game],
    ["/fighters", copy.nav.fighters],
    ["/arenas", copy.nav.arenas],
    ["/legacy", copy.nav.legacy],
    ["/gallery", copy.footer.gallery],
  ] as const;
  const project = [
    ["/roadmap", copy.footer.roadmap],
    ["/news", copy.nav.devlog],
    ["/about", copy.footer.about],
    ["/contact", copy.footer.contact],
    ["/waitlist", copy.nav.waitlist],
  ] as const;
  const links = (items: readonly (readonly [string, string])[]) =>
    items.map(([path, label]) => (
      <li key={path}>
        <Link href={href(locale, path)}>{label}</Link>
      </li>
    ));
  const malagasy = languages.find((language) => language.code === "mg")!;
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <Wordmark />
          <p>{copy.footer.line}</p>
          <p>
            {malagasy.label}: {copy.nav.awaitingReview}.
          </p>
        </div>
        <nav aria-label={copy.footer.explore}>
          <h2>{copy.footer.explore}</h2>
          <ul>{links(explore)}</ul>
        </nav>
        <nav aria-label={copy.footer.project}>
          <h2>{copy.footer.project}</h2>
          <ul>{links(project)}</ul>
        </nav>
        <ul className="footer-legal">
          {links([
            ["/privacy", copy.footer.privacy],
            ["/credits", copy.footer.credits],
          ])}
          <li>
            <a href={repoUrl}>{copy.footer.source}</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
