import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { traditionNotes, researchRegisterSummary } from "@/data/heritage";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Cultural Heritage",
  description:
    "MORAINGY's cultural heritage program: researching Malagasy combat traditions region by region, distinguishing verified evidence from community testimony and fiction, and publishing with sources.",
  alternates: { canonical: "/heritage" },
};

const evidenceLevels = [
  {
    title: "Verified historical evidence",
    text: "Claims supported by documented, reviewable sources.",
  },
  {
    title: "Community testimony",
    text: "Oral history and community knowledge, presented as testimony with its provenance.",
  },
  {
    title: "Scholarly interpretation",
    text: "Analysis by researchers, cited as interpretation rather than fact.",
  },
  {
    title: "Disputed information",
    text: "Where accounts conflict, the conflict is shown — not hidden.",
  },
  {
    title: "Fictional game adaptation",
    text: "Game fiction is always labeled as fiction, never presented as history.",
  },
];

const topics = [
  "The meaning of Moraingy",
  "Historical context",
  "Regional traditions",
  "Fighting disciplines",
  "Community significance",
  "Music and rhythm",
  "Clothing and presentation",
  "Language and terminology",
  "Oral histories",
  "Cultural values",
  "Generational transmission",
  "Research methodologies",
];

export default function HeritagePage() {
  return (
    <div>
      <PageHeader
        eyebrow="Cultural Heritage"
        title="Researched, Not Assumed"
        subtitle="MORAINGY's cultural mission depends on honesty: traditions are researched individually, documented with sources, and never homogenized into a single invented story."
      />

      <section className="section bg-moraingy-obsidian">
        <div className="container-page">
          <SectionHeading
            eyebrow="Evidence Standards"
            title="Five Ways We Present Information"
            subtitle="The website and the game distinguish evidence from fiction at every level."
          />
          <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2 lg:grid-cols-3">
            {evidenceLevels.map((item) => (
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
        </div>
      </section>

      <section className="section border-y border-moraingy-gold/10 bg-moraingy-deep">
        <div className="container-page">
          <SectionHeading
            eyebrow="Traditions"
            title="Combat Traditions Under Research"
            subtitle="Each tradition is researched separately. None of these are claimed to be equivalent or uniformly practiced across Madagascar."
          />
          <div className="mx-auto max-w-4xl space-y-4">
            {traditionNotes.map((note) => (
              <div key={note.id} className="card p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold text-moraingy-ivory">
                    {note.name}
                  </h3>
                  <span className="text-xs font-semibold uppercase tracking-wider text-moraingy-bronze">
                    Research lead
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-moraingy-ivory/70">
                  {note.description.en}
                </p>
                {note.sourceReferences.map((source, i) => (
                  <div key={i} className="mt-3 border-t border-moraingy-gold/10 pt-3">
                    <p className="text-xs font-semibold text-moraingy-ivory/80">
                      {source.title}
                    </p>
                    <a
                      href={source.reference}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-all text-xs text-moraingy-gold transition-colors hover:text-moraingy-ivory"
                    >
                      {source.reference}
                    </a>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-moraingy-obsidian">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 font-display text-2xl text-moraingy-ivory">
              Research Topics
            </h2>
            <ul className="space-y-2.5">
              {topics.map((topic) => (
                <li
                  key={topic}
                  className="flex gap-3 text-sm text-moraingy-ivory/75"
                >
                  <span aria-hidden className="mt-2 h-1 w-4 shrink-0 bg-moraingy-gold/60" />
                  {topic}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-6 font-display text-2xl text-moraingy-ivory">
              Fighter Research Register
            </h2>
            <div className="card p-7">
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-b border-moraingy-gold/10 pb-3">
                  <dt className="text-moraingy-stone">Named candidates</dt>
                  <dd className="font-accent text-xl text-moraingy-gold">
                    {researchRegisterSummary.totalCandidates}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-moraingy-gold/10 pb-3">
                  <dt className="text-moraingy-stone">Published on this site</dt>
                  <dd className="font-accent text-xl text-moraingy-gold">
                    {researchRegisterSummary.publishedOnSite}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-moraingy-stone">Register last updated</dt>
                  <dd className="text-moraingy-ivory/80">
                    {researchRegisterSummary.lastUpdated}
                  </dd>
                </div>
              </dl>
              <p className="mt-5 text-sm leading-relaxed text-moraingy-ivory/70">
                {researchRegisterSummary.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-moraingy-gold/10 bg-moraingy-deep">
        <div className="container-page max-w-3xl text-center">
          <h2 className="font-display text-3xl text-moraingy-ivory">
            The Game&apos;s Fiction Is Labeled
          </h2>
          <p className="mt-4 leading-relaxed text-moraingy-ivory/75">
            MORAINGY is a game: it will contain invented characters, balance
            and stories. Those inventions are creative work — never presented
            as documentary fact. The heritage program stands beside the game,
            built on sources, permissions and honesty.
          </p>
          <div className="mt-8">
            <ButtonLink href="/community/submit-fighter" variant="secondary">
              Contribute Your Knowledge
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
}
