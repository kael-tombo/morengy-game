import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedFighters } from "@/data/fighters";
import { regions } from "@/data/regions";
import { StatMeter } from "@/components/fighters/StatMeter";
import { ButtonLink } from "@/components/ui/Button";
import { brand } from "@/lib/brand";

interface FighterProfilePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPublishedFighters().map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: FighterProfilePageProps): Promise<Metadata> {
  const { slug } = await params;
  const fighter = getPublishedFighters().find((f) => f.slug === slug);
  if (!fighter) return { title: "Fighter not found" };

  return {
    title: fighter.displayName,
    description:
      fighter.identityType === "FICTIONAL_CHARACTER"
        ? `${fighter.displayName} is a fictional concept character for ${brand.name}. Profile includes design intent and clearly labeled fictional attributes.`
        : `${fighter.displayName} — verified profile on the ${brand.name} website.`,
    alternates: { canonical: `/fighters/${fighter.slug}` },
  };
}

const generationLabels = {
  HISTORICAL: "Historical generation",
  FORMER: "Former generation",
  CONTEMPORARY: "Contemporary generation",
  EMERGING: "Emerging generation",
  UNKNOWN: "Generation unknown",
} as const;

export default async function FighterProfilePage({
  params,
}: FighterProfilePageProps) {
  const { slug } = await params;
  const published = getPublishedFighters();
  const fighter = published.find((f) => f.slug === slug);
  if (!fighter) notFound();

  const isFictional = fighter.identityType === "FICTIONAL_CHARACTER";
  const character = fighter.gameCharacter;
  const region = regions.find((r) => r.slug === fighter.origin.regionId);
  const related = published
    .filter((f) => f.id !== fighter.id)
    .slice(0, 3);

  return (
    <div>
      {/* Profile header */}
      <section className="border-b border-moraingy-gold/15 bg-moraingy-deep">
        <div className="container-page grid gap-10 py-20 md:grid-cols-[280px_1fr] md:py-28">
          {/* Portrait treatment */}
          <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-md border border-moraingy-gold/25 bg-gradient-to-b from-moraingy-obsidian to-moraingy-deep">
            <span
              aria-hidden
              className="select-none font-display text-[10rem] text-moraingy-gold/15"
            >
              {fighter.displayName.charAt(0)}
            </span>
            <span className="absolute bottom-4 left-4 rounded-full border border-moraingy-gold/50 bg-moraingy-deep/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-moraingy-gold">
              {isFictional
                ? "Fictional character"
                : "Approved portrait pending"}
            </span>
          </div>

          {/* Identity */}
          <div>
            <nav aria-label="Breadcrumb" className="text-xs text-moraingy-stone">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li>
                  <Link href="/fighters" className="transition-colors hover:text-moraingy-gold">
                    Fighters
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-moraingy-ivory/70">
                  {fighter.displayName}
                </li>
              </ol>
            </nav>

            <h1 className="mt-4 text-4xl text-moraingy-ivory md:text-6xl">
              {fighter.displayName}
            </h1>
            {fighter.aliases[0] && (
              <p className="mt-2 text-xl italic text-moraingy-gold">
                &ldquo;{fighter.aliases[0]}&rdquo;
              </p>
            )}

            <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="font-semibold uppercase tracking-wider text-moraingy-stone">
                  Region
                </dt>
                <dd className="mt-1 text-moraingy-ivory">
                  {fighter.origin.regionLabel ?? "Unrecorded"}
                </dd>
              </div>
              <div>
                <dt className="font-semibold uppercase tracking-wider text-moraingy-stone">
                  Generation
                </dt>
                <dd className="mt-1 text-moraingy-ivory">
                  {generationLabels[fighter.generation]}
                </dd>
              </div>
              <div>
                <dt className="font-semibold uppercase tracking-wider text-moraingy-stone">
                  Disciplines
                </dt>
                <dd className="mt-1 text-moraingy-ivory">
                  {fighter.disciplines.join(", ")}
                </dd>
              </div>
              <div>
                <dt className="font-semibold uppercase tracking-wider text-moraingy-stone">
                  Identity
                </dt>
                <dd className="mt-1 text-moraingy-ivory">
                  {isFictional ? "Fictional game character" : "Real person"}
                </dd>
              </div>
            </dl>

            {isFictional && (
              <p className="mt-6 rounded-md border border-moraingy-gold/30 bg-moraingy-gold/5 p-4 text-sm leading-relaxed text-moraingy-ivory/80">
                This is a fictional character created for {brand.name}&apos;s
                design work. Not based on any real person. Attributes below are
                fictional game balance, not sporting records.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Biography */}
      <section className="section bg-moraingy-obsidian">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_360px]">
          <div>
            <h2 className="mb-6 font-display text-2xl text-moraingy-ivory">
              Story &amp; Background
            </h2>
            <div className="prose-moraingy">
              <p>{fighter.biography.en}</p>
            </div>

            {!isFictional && fighter.activityEvidence.length > 0 && (
              <div className="mt-10">
                <h3 className="mb-4 font-display text-xl text-moraingy-ivory">
                  Documented Activity
                </h3>
                <ul className="space-y-4">
                  {fighter.activityEvidence.map((evidence, i) => (
                    <li key={i} className="card p-5 text-sm">
                      <p className="text-moraingy-ivory/85">{evidence.summary}</p>
                      <p className="mt-1 text-xs text-moraingy-stone">
                        Latest verified year:{" "}
                        {evidence.lastVerifiedYear ?? "unknown"}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {!isFictional && fighter.sourceReferences.length > 0 && (
              <div className="mt-10">
                <h3 className="mb-4 font-display text-xl text-moraingy-ivory">
                  Sources
                </h3>
                <ul className="space-y-3">
                  {fighter.sourceReferences.map((source, i) => (
                    <li key={i} className="card p-5 text-sm">
                      <p className="font-semibold text-moraingy-ivory">
                        {source.title}
                      </p>
                      <p className="mt-1 text-xs text-moraingy-stone">
                        Supports: {source.supportsClaim}
                      </p>
                      {source.reference.startsWith("http") ? (
                        <a
                          href={source.reference}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 block break-all text-moraingy-gold transition-colors hover:text-moraingy-ivory"
                        >
                          {source.reference}
                        </a>
                      ) : (
                        <p className="mt-1 text-moraingy-ivory/70">
                          {source.reference}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {region && (
              <div className="mt-10">
                <h3 className="mb-4 font-display text-xl text-moraingy-ivory">
                  Region of Origin
                </h3>
                <div className="card p-6">
                  <p className="font-display text-lg font-semibold text-moraingy-ivory">
                    {region.name}
                  </p>
                  <p className="mt-2 text-sm text-moraingy-ivory/70">
                    {region.introduction.en}
                  </p>
                  <div className="mt-4">
                    <Link
                      href={`/world/${region.slug}`}
                      className="text-sm font-semibold text-moraingy-gold transition-colors hover:text-moraingy-ivory"
                    >
                      Explore {region.name} →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar: game character data */}
          <aside>
            {character ? (
              <div className="card p-6">
                <h2 className="font-display text-lg font-semibold text-moraingy-ivory">
                  Game Character Data
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-moraingy-ivory/70">
                  {character.availabilityNote}
                </p>
                <div className="mt-4 border-t border-moraingy-gold/10 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-moraingy-stone">
                    Fighting style
                  </p>
                  <p className="mt-1 text-sm text-moraingy-ivory/85">
                    {character.fightingStyle}
                  </p>
                </div>
                {character.attributes && (
                  <div className="mt-5 space-y-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-moraingy-stone">
                      Fictional balance attributes
                    </p>
                    {Object.entries(character.attributes).map(([label, value]) => (
                      <StatMeter
                        key={label}
                        label={label}
                        value={value}
                      />
                    ))}
                  </div>
                )}
                {character.signatureMoves && (
                  <div className="mt-5 border-t border-moraingy-gold/10 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-moraingy-stone">
                      Signature moves (fiction)
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {character.signatureMoves.map((move) => (
                        <li
                          key={move}
                          className="rounded-full border border-moraingy-gold/40 px-3 py-1 text-xs text-moraingy-ivory/80"
                        >
                          {move}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <div className="card border-moraingy-bronze/40 p-6">
                <h2 className="font-display text-lg font-semibold text-moraingy-ivory">
                  Game availability
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-moraingy-ivory/70">
                  No game character linked to this record yet. Historical
                  remembrance and playable appearances are tracked separately.
                </p>
              </div>
            )}

            <div className="card mt-6 p-6">
              <h2 className="font-display text-base font-semibold text-moraingy-ivory">
                Something wrong?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-moraingy-ivory/70">
                If you are the fighter or their family and something here needs
                correcting, the correction process is open to you.
              </p>
              <div className="mt-4">
                <ButtonLink href="/community/submit-fighter" variant="secondary">
                  Request a Correction
                </ButtonLink>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="section border-t border-moraingy-gold/10 bg-moraingy-deep">
          <div className="container-page">
            <h2 className="mb-8 text-center font-display text-2xl text-moraingy-ivory">
              Related Fighters
            </h2>
            <div className="mx-auto grid max-w-4xl gap-8 sm:grid-cols-3">
              {related.map((f) => (
                <div key={f.id} className="card card-hover p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-moraingy-stone">
                    {f.identityType === "FICTIONAL_CHARACTER"
                      ? "Fictional character"
                      : "Fighter"}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-moraingy-ivory">
                    {f.displayName}
                  </h3>
                  <Link
                    href={`/fighters/${f.slug}`}
                    className="mt-3 inline-block text-sm font-semibold text-moraingy-gold transition-colors hover:text-moraingy-ivory"
                  >
                    View profile →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
