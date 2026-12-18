import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRegionBySlug, regions } from "@/data/regions";
import { getArenasByRegion } from "@/data/arenas";
import { getPublishedFighters } from "@/data/fighters";
import { PageHeader } from "@/components/ui/PageHeader";
import { ArenaCard } from "@/components/game/ArenaCard";
import { FighterCard } from "@/components/fighters/FighterCard";

interface RegionPageProps {
  params: Promise<{ regionSlug: string }>;
}

export function generateStaticParams() {
  return regions.map((r) => ({ regionSlug: r.slug }));
}

export async function generateMetadata({
  params,
}: RegionPageProps): Promise<Metadata> {
  const { regionSlug } = await params;
  const region = getRegionBySlug(regionSlug);
  if (!region) return { title: "Region not found" };
  return {
    title: region.name,
    description: `${region.name} in MORAINGY's proposed world: ${region.introduction.en}`,
    alternates: { canonical: `/world/${region.slug}` },
  };
}

export default async function RegionPage({ params }: RegionPageProps) {
  const { regionSlug } = await params;
  const region = getRegionBySlug(regionSlug);
  if (!region) notFound();

  const arenas = getArenasByRegion(region.id);
  const fighters = getPublishedFighters().filter((f) =>
    region.fighterSlugs.includes(f.slug)
  );

  const relatedRegions = regions.filter((r) => r.id !== region.id).slice(0, 3);

  return (
    <div>
      <PageHeader
        eyebrow="Explore Madagascar"
        title={region.name}
        subtitle={region.nameLocal ? `${region.nameLocal} — ${region.introduction.en}` : region.introduction.en}
      />

      <section className="section bg-moraingy-obsidian">
        <div className="container-page">
          <nav aria-label="Breadcrumb" className="mb-8 text-xs text-moraingy-stone">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/world" className="transition-colors hover:text-moraingy-gold">
                  Explore Madagascar
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-moraingy-ivory/70">
                {region.name}
              </li>
            </ol>
          </nav>

          {/* Research status — always visible, always honest */}
          <div className="card mb-12 border-moraingy-bronze/40 p-6">
            <h2 className="font-display text-base font-semibold text-moraingy-ivory">
              Research status
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-moraingy-ivory/75">
              {region.researchStatus}
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-[1fr_340px]">
            <div>
              {/* Localities */}
              <h2 className="mb-4 font-display text-2xl text-moraingy-ivory">
                Places in this group
              </h2>
              {region.localities.length > 0 ? (
                <ul className="flex flex-wrap gap-2">
                  {region.localities.map((locality) => (
                    <li
                      key={locality}
                      className="rounded-full border border-moraingy-gold/40 px-4 py-1.5 text-sm text-moraingy-ivory/85"
                    >
                      {locality}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-moraingy-stone">
                  No localities listed yet.
                </p>
              )}

              {/* Chapter */}
              {region.chapter && (
                <div className="mt-10">
                  <h2 className="mb-4 font-display text-2xl text-moraingy-ivory">
                    Proposed Game Chapter
                  </h2>
                  <div className="card p-6">
                    <h3 className="font-display text-lg font-semibold text-moraingy-gold">
                      {region.chapter.title.en}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-moraingy-ivory/70">
                      {region.chapter.description.en}
                    </p>
                  </div>
                </div>
              )}

              {/* Arenas */}
              <div className="mt-10">
                <h2 className="mb-4 font-display text-2xl text-moraingy-ivory">
                  Proposed Arenas
                </h2>
                {arenas.length > 0 ? (
                  <div className="grid gap-5 sm:grid-cols-2">
                    {arenas.map((arena) => (
                      <ArenaCard key={arena.id} arena={arena} />
                    ))}
                  </div>
                ) : (
                  <div className="card border-moraingy-bronze/40 p-6">
                    <p className="text-sm text-moraingy-ivory/70">
                      No arena concepts proposed for this group yet.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Fighters */}
            <aside>
              <h2 className="mb-4 font-display text-2xl text-moraingy-ivory">
                Published Fighters
              </h2>
              {fighters.length > 0 ? (
                <div className="space-y-5">
                  {fighters.map((fighter) => (
                    <FighterCard key={fighter.id} fighter={fighter} />
                  ))}
                </div>
              ) : (
                <div className="card border-moraingy-bronze/40 p-6">
                  <p className="text-sm leading-relaxed text-moraingy-ivory/70">
                    No verified fighters from this group are published yet.
                    Real fighters appear only after research and clearance.
                  </p>
                </div>
              )}

              {/* Sources */}
              {region.sourceReferences.length > 0 && (
                <div className="mt-10">
                  <h3 className="mb-3 font-display text-lg text-moraingy-ivory">
                    Sources
                  </h3>
                  <ul className="space-y-3">
                    {region.sourceReferences.map((source, i) => (
                      <li key={i} className="card p-4 text-sm">
                        <p className="font-semibold text-moraingy-ivory">
                          {source.title}
                        </p>
                        <p className="mt-1 text-xs text-moraingy-stone">
                          {source.reference}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>

      {/* Related regions */}
      <section className="section border-t border-moraingy-gold/10 bg-moraingy-deep">
        <div className="container-page">
          <h2 className="mb-8 text-center font-display text-2xl text-moraingy-ivory">
            Keep Exploring
          </h2>
          <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-4">
            {relatedRegions.map((r) => (
              <Link
                key={r.id}
                href={`/world/${r.slug}`}
                className="card card-hover px-6 py-4 font-display font-semibold text-moraingy-ivory"
              >
                {r.name} →
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
