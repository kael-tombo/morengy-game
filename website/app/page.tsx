import type { Metadata } from "next";
import Link from "next/link";
import { HeroSection } from "@/components/game/HeroSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { FighterCard } from "@/components/fighters/FighterCard";
import { RegionCard } from "@/components/world/RegionCard";
import { NewsCard } from "@/components/news/NewsCard";
import { getPublishedFighters } from "@/data/fighters";
import { regions } from "@/data/regions";
import { articles } from "@/data/news";
import { gameModes } from "@/data/heritage";
import { brand } from "@/lib/brand";
import {
  BookOpen,
  Compass,
  Crown,
  Globe2,
  HeartHandshake,
  Landmark,
  ScrollText,
  Swords,
} from "lucide-react";

export const metadata: Metadata = {
  title: `${brand.name} — ${brand.subtitle}`,
  description: `${brand.slogan} Discover MORAINGY, the Malagasy fighting game preserving Madagascar's martial heritage — its traditions, fighters and the stories of generations.`,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const featuredFighters = getPublishedFighters().slice(0, 3);
  const featuredRegions = regions.slice(0, 3);
  const latestNews = articles.slice(0, 3);

  return (
    <div>
      {/* 01 — Cinematic hero */}
      <HeroSection />

      {/* 02 — The soul of MORAINGY */}
      <section id="mission" className="section bg-moraingy-obsidian">
        <div className="container-page">
          <SectionHeading
            eyebrow="The Soul of MORAINGY"
            title="More Than a Fight. A Living Heritage."
            subtitle="MORAINGY exists to remember, celebrate and transmit Madagascar's martial heritage — from the southernmost communities to the northernmost villages."
          />
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {[
              {
                icon: <ScrollText aria-hidden />,
                title: "Remember the Past",
                text: "Honor historical fighters and forgotten legends whose names deserve to survive.",
              },
              {
                icon: <Swords aria-hidden />,
                title: "Celebrate Today",
                text: "Present contemporary fighters and emerging athletes with accuracy and respect.",
              },
              {
                icon: <Globe2 aria-hidden />,
                title: "Pass It On",
                text: "Connect the diaspora and inspire new generations through a game they can be proud of.",
              },
            ].map((item) => (
              <div key={item.title} className="card p-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-moraingy-gold/40 bg-moraingy-gold/10 text-moraingy-gold">
                  {item.icon}
                </div>
                <h3 className="font-display text-lg font-semibold text-moraingy-ivory">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-moraingy-ivory/70">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <ButtonLink href="/about" variant="secondary">
              Discover Our Heritage
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 03 — Featured fighters */}
      <section className="section border-y border-moraingy-gold/10 bg-moraingy-deep">
        <div className="container-page">
          <SectionHeading
            eyebrow="The Roster"
            title="Featured Fighters"
            subtitle="Concept characters from the game's design work — clearly marked. Verified real fighters appear here only after research and clearance."
          />
          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
            {featuredFighters.map((fighter) => (
              <FighterCard key={fighter.id} fighter={fighter} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <ButtonLink href="/fighters">Explore the Fighters</ButtonLink>
          </div>
        </div>
      </section>

      {/* 04 — Explore Madagascar */}
      <section className="section bg-moraingy-obsidian">
        <div className="container-page">
          <SectionHeading
            eyebrow="The Island"
            title="Explore Madagascar"
            subtitle="From the extreme north to the far south — a national world of regions, traditions and proposed arenas. Accessible as a list, by design."
          />
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {featuredRegions.map((region) => (
              <RegionCard key={region.id} region={region} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <ButtonLink href="/world" variant="secondary">
              <Compass aria-hidden size={18} />
              Explore All Regions
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 05 — Gameplay experience */}
      <section className="section border-y border-moraingy-gold/10 bg-moraingy-deep">
        <div className="container-page">
          <SectionHeading
            eyebrow="The Game"
            title="The MORAINGY Experience"
            subtitle="Traditional combat at its core, with modes planned across the development roadmap. Statuses are honest — nothing is claimed as released."
          />
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {gameModes.slice(0, 6).map((mode) => (
              <div key={mode.id} className="card p-6">
                <h3 className="font-display text-base font-semibold text-moraingy-ivory">
                  {mode.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-moraingy-ivory/70">
                  {mode.description.en}
                </p>
                <p className="mt-3 text-xs italic text-moraingy-stone">
                  {mode.statusNote}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <ButtonLink href="/game">Discover the Game</ButtonLink>
          </div>
        </div>
      </section>

      {/* 06 — Generations of legends */}
      <section className="section bg-moraingy-obsidian">
        <div className="container-page">
          <SectionHeading
            eyebrow="The Lineage"
            title="Generations of Legends"
            subtitle="Every fighter deserves remembrance — not only the famous ones."
          />
          <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
            {[
              {
                title: "The Ancestors",
                text: "The origins of the practice, carried in oral memory and community tradition.",
              },
              {
                title: "The Forgotten Legends",
                text: "Village champions and regional masters whose names time almost erased.",
              },
              {
                title: "The Living Legends",
                text: "Contemporary fighters and mentors who carry the tradition today.",
              },
              {
                title: "The New Generation",
                text: "Emerging adult athletes who will write the next chapters.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="card card-hover border-l-4 border-l-moraingy-gold/60 p-6"
              >
                <h3 className="font-display text-lg font-semibold text-moraingy-gold">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-moraingy-ivory/70">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 07 — Hall of Legends */}
      <section className="section border-y border-moraingy-gold/10 bg-moraingy-deep">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="The Archive"
              title="Hall of Legends"
              subtitle="The in-game cultural archive — an interactive museum of verified biographies, memorials and heritage galleries."
            />
            <p className="-mt-6 text-moraingy-ivory/70">
              Basic verified biographies and memorials will always be free. No
              fighter&apos;s remembrance will ever be hidden behind a payment or a
              skill gate.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-moraingy-ivory/70">
              <li className="flex gap-3">
                <Landmark aria-hidden className="mt-0.5 shrink-0 text-moraingy-gold" size={18} />
                Regional and generational galleries
              </li>
              <li className="flex gap-3">
                <BookOpen aria-hidden className="mt-0.5 shrink-0 text-moraingy-gold" size={18} />
                Verified biographies with source attribution
              </li>
              <li className="flex gap-3">
                <Crown aria-hidden className="mt-0.5 shrink-0 text-moraingy-gold" size={18} />
                Memorials to fighters whose stories deserve to survive
              </li>
            </ul>
            <div className="mt-8">
              <ButtonLink href="/legends" variant="secondary">
                Enter the Hall of Legends
              </ButtonLink>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-md border border-moraingy-gold/20">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/media/concept/hall-of-legends.webp"
              alt="Concept art of a quiet heritage exhibition hall with non-identifying silhouettes"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
            <p className="absolute bottom-3 left-3 rounded-full border border-moraingy-gold/60 bg-moraingy-deep/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-moraingy-gold">
              Concept art
            </p>
          </div>
        </div>
      </section>

      {/* 08 — Message to the diaspora */}
      <section className="section bg-moraingy-obsidian">
        <div className="container-page max-w-4xl text-center">
          <SectionHeading
            eyebrow="Across the Oceans"
            title="A Message to the Diaspora"
            subtitle="For Malagasy families everywhere — and for the children growing up far from the island."
          />
          <p className="mx-auto max-w-2xl leading-relaxed text-moraingy-ivory/80">
            MORAINGY is built so a child born abroad can discover where their
            family comes from — through language, fighters, landscapes, music
            and traditions. It connects families and generations to Madagascar,
            one story at a time.
          </p>
          <div className="mt-8">
            <ButtonLink href="/diaspora" variant="secondary">
              <HeartHandshake aria-hidden size={18} />
              Discover the Diaspora Experience
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 09 — Roadmap summary */}
      <section className="section border-t border-moraingy-gold/10 bg-moraingy-deep">
        <div className="container-page">
          <SectionHeading
            eyebrow="The Road"
            title="From First Prototype to National Legacy"
            subtitle="A long-term roadmap with honest statuses — planning targets, not guaranteed delivery dates."
          />
          <div className="mx-auto max-w-3xl space-y-3">
            {[
              { phase: "Foundations", note: "Research, brand and audit — in progress" },
              { phase: "First playable combat", note: "Two fighters, one arena — proposed" },
              { phase: "Cultural vertical slice", note: "Polished prototype — proposed" },
              { phase: "First mobile edition", note: "Offline gameplay, training, tournaments — proposed" },
              { phase: "National expansion", note: "Regions, traditions, Hall of Legends — proposed" },
              { phase: "International edition", note: "PC, multiplayer, diaspora — subject to resources" },
            ].map((item, i) => (
              <div
                key={item.phase}
                className="flex items-center gap-4 border-l-2 border-moraingy-gold/30 pl-5"
              >
                <span className="font-accent text-sm tracking-widest text-moraingy-gold">
                  {String(i).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-semibold text-moraingy-ivory">{item.phase}</p>
                  <p className="text-sm text-moraingy-stone">{item.note}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <ButtonLink href="/roadmap" variant="secondary">
              Read the Full Roadmap
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 10 — Media + 11 — Community in one band */}
      <section className="section bg-moraingy-obsidian">
        <div className="container-page grid items-start gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="The Studio"
              title="Development Journal"
              subtitle="Real milestones from the project's own history — no fabricated announcements."
            />
            <div className="space-y-5">
              {latestNews.map((post) => (
                <NewsCard key={post.id} post={post} />
              ))}
            </div>
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Take Part"
              title="Help Preserve the Legacy"
              subtitle="Fighters, families, historians, photographers, translators, artists and players — the project grows with its community."
            />
            <div className="card p-8">
              <ul className="space-y-4 text-sm leading-relaxed text-moraingy-ivory/75">
                <li>
                  <strong className="text-moraingy-gold">Nominate a fighter.</strong>{" "}
                  Share a documented name and story so it can be researched and
                  remembered.
                </li>
                <li>
                  <strong className="text-moraingy-gold">Contribute knowledge.</strong>{" "}
                  Regional traditions, historical context, language review —
                  every verified contribution counts.
                </li>
                <li>
                  <strong className="text-moraingy-gold">Follow development.</strong>{" "}
                  The waitlist opens when a real build is ready to test.
                </li>
              </ul>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/community/submit-fighter">
                  Submit a Fighter
                </ButtonLink>
                <ButtonLink href="/community" variant="secondary">
                  Join the Community
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12 — Final CTA */}
      <section className="relative overflow-hidden border-t border-moraingy-gold/15 bg-moraingy-deep">
        <div
          aria-hidden
          className="absolute inset-0 opacity-25"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/media/concept/concept-board.webp"
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 hero-overlay" />
        </div>
        <div className="container-page relative py-24 text-center">
          <h2 className="text-4xl text-moraingy-ivory md:text-5xl">
            {brand.slogan}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-moraingy-ivory/80">
            Follow the journey, nominate a fighter, or simply stay curious about
            Madagascar&apos;s martial heritage.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <ButtonLink href="/waitlist" size="lg">
              Join the Waitlist
            </ButtonLink>
            <ButtonLink href="/news" variant="secondary" size="lg">
              Follow Development
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Hidden fallback link for crawlers to key sections */}
      <nav aria-hidden className="sr-only">
        <Link href="/game">The Game</Link>
        <Link href="/fighters">Fighters</Link>
        <Link href="/world">Explore Madagascar</Link>
        <Link href="/legends">Hall of Legends</Link>
        <Link href="/media">Media</Link>
        <Link href="/news">News</Link>
        <Link href="/roadmap">Roadmap</Link>
      </nav>
    </div>
  );
}
