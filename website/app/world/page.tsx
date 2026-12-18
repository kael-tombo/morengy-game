import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { RegionCard } from "@/components/world/RegionCard";
import { regions } from "@/data/regions";
import { arenas } from "@/data/arenas";

export const metadata: Metadata = {
  title: "Explore Madagascar",
  description:
    "Explore MORAINGY's proposed world — nine narrative regions from the extreme north to the far south, with research status and proposed arena concepts. An accessible list, by design.",
  alternates: { canonical: "/world" },
};

export default function WorldPage() {
  return (
    <div>
      <PageHeader
        eyebrow="The Island"
        title="Explore Madagascar"
        subtitle="A national world, from the southernmost communities to the northernmost villages — presented as an accessible regional list rather than a required graphical map."
        image={{
          src: "/media/concept/concept-board.webp",
          alt: "Mood board with fictional concept scenes of coastal fighters, southern terrain, a highland arena and a heritage exhibition",
          label: "Concept artwork only — not a geographic map.",
        }}
      />

      <section className="section bg-moraingy-obsidian">
        <div className="container-page">
          <div className="card mb-12 border-moraingy-bronze/40 p-6">
            <h2 className="font-display text-base font-semibold text-moraingy-ivory">
              How to read this page
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-moraingy-ivory/75">
              The nine groups below are{" "}
              <strong className="text-moraingy-gold">narrative design groups</strong>{" "}
              for the game&apos;s world — not official administrative regions.
              Content is added as research verifies it; gaps are shown
              honestly, and no content is manufactured to fill them.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {regions.map((region) => (
              <RegionCard key={region.id} region={region} />
            ))}
          </div>
        </div>
      </section>

      {/* Arena collection */}
      <section className="section border-t border-moraingy-gold/10 bg-moraingy-deep">
        <div className="container-page">
          <h2 className="mb-3 text-center font-display text-3xl text-moraingy-ivory">
            Proposed Arenas
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-center text-moraingy-ivory/70">
            {arenas.length} arena concepts inspired by places across the island.
            Every one is a proposal for the game — none is claimed as a
            documented competition venue.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {arenas.map((arena) => (
              <div key={arena.id} className="card card-hover p-5">
                <h3 className="font-display text-base font-semibold text-moraingy-ivory">
                  {arena.name}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-moraingy-gold">
                  {arena.locationLabel}
                </p>
                <p className="mt-2 text-sm text-moraingy-ivory/70">
                  {arena.description.en}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
