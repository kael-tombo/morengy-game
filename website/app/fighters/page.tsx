import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { FighterFilters } from "@/components/fighters/FighterFilters";
import { FighterCard } from "@/components/fighters/FighterCard";
import { getPublishedFighters } from "@/data/fighters";
import { regions } from "@/data/regions";
import { matchesSearch } from "@/lib/utils";
import type { FighterCollection, FighterGeneration } from "@/types";
import { researchRegisterSummary } from "@/data/heritage";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Fighters",
  description:
    "Discover the fighters of MORAINGY. Concept characters are clearly labeled as fiction; verified real fighters appear only after research, permission and clearance.",
  alternates: { canonical: "/fighters" },
};

const VALID_GENERATIONS: FighterGeneration[] = [
  "HISTORICAL",
  "FORMER",
  "CONTEMPORARY",
  "EMERGING",
  "UNKNOWN",
];

const VALID_COLLECTIONS: FighterCollection[] = [
  "TRADITIONAL_MORAINGY",
  "HISTORICAL_LEGENDS",
  "LIVING_LEGENDS",
  "CONTEMPORARY_GENERATION",
  "MASTERS_AND_MENTORS",
  "WOMEN_PRACTITIONERS",
  "DIASPORA_FIGHTERS",
  "MODERN_COMBAT_ATHLETES",
  "FICTIONAL_GAME_CHARACTERS",
];

interface FightersPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function FightersPage({ searchParams }: FightersPageProps) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q : "";
  const regionParam = typeof params.region === "string" ? params.region : "";
  const generationParam =
    typeof params.generation === "string" ? params.generation : "";
  const collectionParam =
    typeof params.collection === "string" ? params.collection : "";

  const published = getPublishedFighters();

  const filtered = published.filter((fighter) => {
    if (q && !matchesSearch(q, fighter.displayName, ...fighter.aliases, fighter.origin.regionLabel, fighter.origin.locality)) {
      return false;
    }
    if (regionParam && fighter.origin.regionId !== regionParam) return false;
    if (
      generationParam &&
      (VALID_GENERATIONS.includes(generationParam as FighterGeneration)
        ? fighter.generation !== generationParam
        : true)
    ) {
      return false;
    }
    if (
      collectionParam &&
      (VALID_COLLECTIONS.includes(collectionParam as FighterCollection)
        ? !fighter.collections.includes(collectionParam as FighterCollection)
        : true)
    ) {
      return false;
    }
    return true;
  });

  const regionOptions = regions.map((r) => ({ slug: r.slug, label: r.name }));

  return (
    <div>
      <PageHeader
        eyebrow="The Roster"
        title="Fighters of MORAINGY"
        subtitle="Built to hold thousands of cultural records over time — today it begins with clearly labeled concept characters and a promise of verified real stories."
      />

      <section className="section bg-moraingy-obsidian">
        <div className="container-page">
          {/* Publication notice */}
          <div className="card mb-10 border-moraingy-bronze/40 p-6">
            <h2 className="font-display text-base font-semibold text-moraingy-ivory">
              About the roster you see here
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-moraingy-ivory/75">
              Every entry on this page is a{" "}
              <strong className="text-moraingy-gold">fictional game character</strong>,
              invented for the game&apos;s concept work. The research register
              currently holds {researchRegisterSummary.totalCandidates} named
              candidates from 2025–2026 reporting, but{" "}
              <strong className="text-moraingy-ivory">
                none are published here
              </strong>
              : real fighters appear only after identity verification, sourced
              biography and family/rights clearance. Historical biographies
              are never invented, and game statistics are never presented as
              real sporting records.
            </p>
          </div>

          <Suspense>
            <FighterFilters regions={regionOptions} />
          </Suspense>

          <p
            className="mt-6 text-sm text-moraingy-stone"
            aria-live="polite"
          >
            Showing {filtered.length} of {published.length} published fighters
            {q && (
              <>
                {" "}matching &ldquo;{q}&rdquo;
              </>
            )}
            .
          </p>

          {filtered.length > 0 ? (
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((fighter) => (
                <FighterCard key={fighter.id} fighter={fighter} />
              ))}
            </div>
          ) : (
            <div className="card mt-8 p-12 text-center">
              <h2 className="font-display text-xl font-semibold text-moraingy-ivory">
                No fighters match these filters
              </h2>
              <p className="mt-2 text-sm text-moraingy-ivory/70">
                Try a broader search, or clear the filters. If you believe a
                fighter should be here, consider nominating them — verified
                stories are added over time.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Collections explainer */}
      <section className="section border-t border-moraingy-gold/10 bg-moraingy-deep">
        <div className="container-page">
          <h2 className="mb-8 text-center font-display text-2xl text-moraingy-ivory">
            The Collections
          </h2>
          <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
            {[
              {
                title: "Traditional Moraingy",
                text: "The foundational identity of the project — traditional practitioners and documented traditions.",
              },
              {
                title: "Generations & Mentors",
                text: "Historical legends, living legends, contemporary and emerging fighters, masters and mentors.",
              },
              {
                title: "Modern & Fictional",
                text: "Modern combat athletes correctly categorized by discipline — MMA, kickboxing, boxing are not Moraingy — plus clearly labeled fictional game characters.",
              },
            ].map((item) => (
              <div key={item.title} className="card p-6">
                <h3 className="font-display text-base font-semibold text-moraingy-gold">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-moraingy-ivory/70">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-moraingy-stone">
            {brand.preservationStatement}
          </p>
        </div>
      </section>
    </div>
  );
}
