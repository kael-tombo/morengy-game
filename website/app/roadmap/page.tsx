import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { RoadmapPhaseCard } from "@/components/game/RoadmapPhaseCard";
import { roadmapPhases } from "@/data/roadmap";

export const metadata: Metadata = {
  title: "Roadmap",
  description:
    "MORAINGY's development roadmap, 2027–2035: from foundations to the definitive experience. Planning targets with honest statuses — not guaranteed delivery dates.",
  alternates: { canonical: "/roadmap" },
};

export default function RoadmapPage() {
  return (
    <div>
      <PageHeader
        eyebrow="The Road Ahead"
        title="Development Roadmap"
        subtitle="A long-term plan for a long-term mission. Dates are planning targets, not promises; statuses reflect evidence, not optimism."
      />

      <section className="section bg-moraingy-obsidian">
        <div className="container-page">
          <div className="card mb-12 border-moraingy-bronze/40 p-6">
            <h2 className="font-display text-base font-semibold text-moraingy-ivory">
              How to read this roadmap
            </h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-moraingy-ivory/75">
              <li>
                <strong className="text-moraingy-gold">In development</strong>{" "}
                means work is actively underway today.
              </li>
              <li>
                <strong className="text-moraingy-gold">Proposed</strong> means
                planned, not started — and subject to research, resources and
                validation.
              </li>
              <li>
                No percentages, no fake progress bars: a phase is completed
                only when its acceptance criteria are verified.
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            {roadmapPhases.map((phase) => (
              <RoadmapPhaseCard key={phase.id} phase={phase} />
            ))}
          </div>

          <p className="mt-10 text-center text-sm text-moraingy-stone">
            The 2027–2035 horizon comes from the approved vision documents
            (Master Blueprint v2.0, Game Design Bible v3.0). Research, consent
            and validation come before any date.
          </p>
        </div>
      </section>
    </div>
  );
}
