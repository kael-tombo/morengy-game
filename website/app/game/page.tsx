import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { FeatureStatusCard } from "@/components/game/FeatureStatusCard";
import { ArenaCard } from "@/components/game/ArenaCard";
import { Accordion } from "@/components/ui/Accordion";
import { arenas } from "@/data/arenas";
import { gameModes } from "@/data/heritage";
import { brand } from "@/lib/brand";
import {
  Gamepad2,
  Map,
  Music,
  ShieldCheck,
  Swords,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "The Game",
  description:
    "Discover MORAINGY's gameplay vision: traditional Malagasy combat, proposed game modes, arena concepts and an honest development status. The game is in development — nothing is presented as released.",
  alternates: { canonical: "/game" },
};

const faqs = [
  {
    id: "release",
    question: "Is MORAINGY released?",
    answer:
      "No. MORAINGY is in development. The Unity project reached a Phase 1 combat prototype milestone in November 2025, and the current focus is foundations: cultural research, verification workflows and auditing the existing implementation. No release date is announced.",
  },
  {
    id: "platforms",
    question: "What platforms is the game planned for?",
    answer:
      "The plan targets Android first (offline, mobile-first), with PC and further platforms proposed for later phases, subject to resources and validation. These are planning targets, not commitments.",
  },
  {
    id: "fighters",
    question: "Will real fighters be playable in the game?",
    answer:
      "Real fighters will only appear as game characters with their identity verified and their explicit permission — including likeness, voice and commercial usage. The website currently shows only fictional concept characters.",
  },
  {
    id: "cost",
    question: "How much will the game cost?",
    answer:
      "No pricing has been decided. The design principle from the vision documents: core entry is free, basic Hall of Legends biographies and memorials are always free, and there is no pay-to-win.",
  },
  {
    id: "authenticity",
    question: "Is everything in the game historically accurate?",
    answer:
      "The project distinguishes verified history from fiction. Combat is a game adaptation inspired by documented traditions; the fictional story campaign is labeled as fiction. Cultural content is researched region by region and published with sources and uncertainty notes.",
  },
];

export default function GamePage() {
  return (
    <div>
      <PageHeader
        eyebrow="The Game"
        title="A Fighting Game Born in Madagascar"
        subtitle="Responsive combat rooted in Malagasy martial traditions, a national world to explore, and a mission: preserve the legacy of every fighter."
        image={{
          src: "/media/concept/coastal-combat.webp",
          alt: "Concept art of two fictional fighters facing each other in a coastal arena",
          label: "Hero image is original concept artwork, not gameplay footage.",
        }}
      />

      {/* Overview */}
      <section className="section bg-moraingy-obsidian">
        <div className="container-page">
          <SectionHeading
            eyebrow="Overview"
            title="Tradition Meets Responsive Combat"
          />
          <div className="mx-auto max-w-3xl space-y-4 text-moraingy-ivory/80 leading-relaxed">
            <p>
              {brand.name} is a combat game inspired by Moraingy, the Malagasy
              fighting tradition — but it is first and foremost a game. Its
              combat must feel responsive and enjoyable on its own, while its
              cultural mission remains authentic on its own.
            </p>
            <p>
              The design pillars from the Game Design Bible: combat,
              authenticity, real fighters, geography, storytelling,
              competition, preservation, accessibility and evolution. Fictional
              content — story campaigns, game balance, invented characters — is
              always clearly separated from factual heritage content.
            </p>
            <p>
              The first playable target is deliberately small: two fighters, one
              arena, core combat and a CPU opponent, validated on Android.
            </p>
          </div>
        </div>
      </section>

      {/* Core systems */}
      <section className="section border-y border-moraingy-gold/10 bg-moraingy-deep">
        <div className="container-page">
          <SectionHeading
            eyebrow="Combat Design"
            title="Core Combat & Systems"
            subtitle="Planned systems with explicit statuses. 'Available' appears only when a verified build supports the claim."
          />
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            <FeatureStatusCard
              icon={<Swords size={22} aria-hidden />}
              title="Core Combat"
              description="Movement, light and heavy strikes, defense, stamina and knock-downs — the foundation of the first playable prototype."
              status="in-development"
              statusNote="Phase 1 systems implemented in the Unity prototype; not yet independently build-validated."
            />
            <FeatureStatusCard
              icon={<ShieldCheck size={22} aria-hidden />}
              title="Regional Rulesets"
              description="Traditional rules and regional variations researched and represented separately — never homogenized into one invented rule set."
              status="planned"
              statusNote="Research leads exist; verification is required first."
            />
            <FeatureStatusCard
              icon={<Users size={22} aria-hidden />}
              title="AI Opponents"
              description="CPU opponents with difficulty levels and individual personalities, evolving across development phases."
              status="prototype"
              statusNote="Early AI systems exist in the Unity prototype."
            />
            <FeatureStatusCard
              icon={<Gamepad2 size={22} aria-hidden />}
              title="Fighter Customization"
              description="A proposed custom fictional fighter for career mode, with equipment, cosmetics and mentor relationships."
              status="long-term"
            />
            <FeatureStatusCard
              icon={<Music size={22} aria-hidden />}
              title="Rhythm & Sound"
              description="Drum-driven presentation inspired by documented traditions, with licensed Malagasy music — always with rights."
              status="planned"
            />
            <FeatureStatusCard
              icon={<Map size={22} aria-hidden />}
              title="National World"
              description="An interactive island experience, regional chapters and proposed arena environments across all of Madagascar."
              status="planned"
              statusNote="Exploration starts as an accessible region list, not a required graphical map."
            />
          </div>
        </div>
      </section>

      {/* Game modes */}
      <section className="section bg-moraingy-obsidian">
        <div className="container-page">
          <SectionHeading
            eyebrow="Ways to Play"
            title="Proposed Game Modes"
            subtitle="From the first quick fight to a long-term online arena."
          />
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            {gameModes.map((mode) => (
              <FeatureStatusCard
                key={mode.id}
                title={mode.name}
                description={mode.description.en}
                status={mode.status}
                statusNote={mode.statusNote}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Arenas */}
      <section className="section border-t border-moraingy-gold/10 bg-moraingy-deep">
        <div className="container-page">
          <SectionHeading
            eyebrow="Battle Grounds"
            title="Arena Concepts"
            subtitle="Proposed environments inspired by places across Madagascar. Every arena is a concept until built and shown in a development build."
          />
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            {arenas.map((arena) => (
              <ArenaCard key={arena.id} arena={arena} />
            ))}
          </div>
        </div>
      </section>

      {/* Development status */}
      <section className="section bg-moraingy-obsidian">
        <div className="container-page max-w-4xl">
          <SectionHeading
            eyebrow="Honest Status"
            title="Development Status"
            subtitle="Where the project stands today."
          />
          <div className="card p-8">
            <dl className="space-y-4 text-sm">
              <div className="flex flex-col gap-1 border-b border-moraingy-gold/10 pb-4 sm:flex-row sm:justify-between">
                <dt className="font-semibold text-moraingy-ivory">Unity combat prototype</dt>
                <dd className="text-moraingy-ivory/70">
                  Phase 1 core systems committed (Nov 2025) — not yet validated against the current vision.
                </dd>
              </div>
              <div className="flex flex-col gap-1 border-b border-moraingy-gold/10 pb-4 sm:flex-row sm:justify-between">
                <dt className="font-semibold text-moraingy-ivory">Visual assets</dt>
                <dd className="text-moraingy-ivory/70">
                  Concept art only. No in-game visuals yet.
                </dd>
              </div>
              <div className="flex flex-col gap-1 border-b border-moraingy-gold/10 pb-4 sm:flex-row sm:justify-between">
                <dt className="font-semibold text-moraingy-ivory">Fighter research</dt>
                <dd className="text-moraingy-ivory/70">
                  Research register in progress; zero names published or licensed yet.
                </dd>
              </div>
              <div className="flex flex-col gap-1 border-b border-moraingy-gold/10 pb-4 sm:flex-row sm:justify-between">
                <dt className="font-semibold text-moraingy-ivory">Public demo / trailer</dt>
                <dd className="text-moraingy-ivory/70">
                  None yet. No download buttons, no fake trailers.
                </dd>
              </div>
              <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
                <dt className="font-semibold text-moraingy-ivory">Next milestone</dt>
                <dd className="text-moraingy-ivory/70">
                  Phase 0 foundations, then a validated two-fighter prototype.
                </dd>
              </div>
            </dl>
            <div className="mt-7">
              <ButtonLink href="/roadmap" variant="secondary">
                View the Full Roadmap
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section border-t border-moraingy-gold/10 bg-moraingy-deep">
        <div className="container-page max-w-3xl">
          <SectionHeading eyebrow="Questions" title="Frequently Asked" />
          <Accordion items={faqs} />
        </div>
      </section>
    </div>
  );
}
