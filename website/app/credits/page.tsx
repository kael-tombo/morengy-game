import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Credits",
  description: "Credits for the MORAINGY website and project.",
  alternates: { canonical: "/credits" },
};

const credits = [
  {
    group: "Project",
    entries: [
      {
        name: "Founder & Game Developer",
        detail:
          "Armand Judicael Ratombotiana — creator of the project, from the first MORENGY prototype to the national MORAINGY vision.",
      },
    ],
  },
  {
    group: "Website",
    entries: [
      {
        name: "Design & Engineering",
        detail:
          "The MORAINGY website transformation: design system, national information architecture, fighter data model, honest status system and accessible experiences.",
      },
      {
        name: "Concept Artwork",
        detail:
          "Original concept art (coastal combat, concept board, southern arena, highlands arena, Hall of Legends) was generated for the project's planning and is labeled as concept art wherever it appears.",
      },
    ],
  },
  {
    group: "Vision Documents",
    entries: [
      {
        name: "Game Design Bible v3.0",
        detail:
          "Roster research register, design pillars, combat design, world direction and roadmap gates (17 Dec 2026).",
      },
      {
        name: "Master Blueprint v2.0",
        detail:
          "National vision, fighter legacy system, engineering and production strategy (17 Dec 2026).",
      },
    ],
  },
  {
    group: "With Thanks",
    entries: [
      {
        name: "Future Contributors",
        detail:
          "Fighters, families, historians, practitioners, translators, musicians and artists who will shape the heritage this project carries — credited as their contributions are made.",
      },
    ],
  },
];

export default function CreditsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Credits"
        title="The People & Work Behind MORAINGY"
        subtitle="Credits grow as contributions are made — nothing here claims more than what exists."
      />
      <section className="section bg-moraingy-obsidian">
        <div className="container-page max-w-3xl space-y-10">
          {credits.map((group) => (
            <div key={group.group}>
              <h2 className="mb-5 font-display text-xl text-moraingy-gold">
                {group.group}
              </h2>
              <div className="space-y-4">
                {group.entries.map((entry) => (
                  <div key={entry.name} className="card p-6">
                    <h3 className="font-semibold text-moraingy-ivory">
                      {entry.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-moraingy-ivory/70">
                      {entry.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <p className="pt-4 text-center text-sm italic text-moraingy-stone">
            {brand.preservationStatement}
          </p>
        </div>
      </section>
    </div>
  );
}
