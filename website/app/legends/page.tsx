import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Hall of Legends",
  description:
    "The Hall of Legends is MORAINGY's in-game cultural archive: a free museum of verified fighter biographies, memorials and heritage galleries. Basic remembrance is never paid.",
  alternates: { canonical: "/legends" },
};

const generations = [
  {
    title: "The Ancestors",
    text: "The earliest carriers of the tradition, remembered through oral history and community memory.",
  },
  {
    title: "The Forgotten Legends",
    text: "Village champions and regional masters whose names time almost erased — the Hall exists to find them again.",
  },
  {
    title: "The Living Legends",
    text: "Contemporary fighters and mentors, celebrated with their consent and their communities' blessing.",
  },
  {
    title: "The New Generation",
    text: "Emerging adult athletes who will carry the tradition into the future.",
  },
];

const principles = [
  {
    title: "Free remembrance",
    text: "Basic verified biographies and memorials are always free — in the game and on this website. Never paywalled, never skill-gated.",
  },
  {
    title: "Evidence over invention",
    text: "Biographies are built from verified sources. Where evidence is missing, the record says so. Nothing is invented to fill a gap.",
  },
  {
    title: "Families are respected",
    text: "Disputed, sensitive or private information is not published. Families can request corrections, and withdrawal is honored.",
  },
  {
    title: "Every name counts",
    text: "The Hall is not only for champions. Lesser-known fighters, mentors and organizers deserve remembrance too.",
  },
];

export default function LegendsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="The Archive"
        title="Hall of Legends"
        subtitle="An interactive museum inside the game — and a commitment that reaches beyond it. Every fighter has a name. Every name has a story."
        image={{
          src: "/media/concept/hall-of-legends.webp",
          alt: "Concept art of a quiet heritage exhibition hall with non-identifying silhouettes",
          label: "Concept art of the Hall of Legends direction.",
        }}
      />

      <section className="section bg-moraingy-obsidian">
        <div className="container-page">
          <SectionHeading
            eyebrow="The Promise"
            title="More Than a Gallery"
            subtitle="The Hall of Legends is designed as a museum experience, not a product catalogue."
          />
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            {principles.map((item) => (
              <div key={item.title} className="card card-hover p-7">
                <h3 className="font-display text-lg font-semibold text-moraingy-gold">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-moraingy-ivory/75">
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
            eyebrow="The Generations"
            title="Four Generations, One Lineage"
          />
          <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
            {generations.map((item, index) => (
              <div
                key={item.title}
                className="card flex items-start gap-5 border-l-4 border-l-moraingy-gold/60 p-6"
              >
                <span className="font-accent text-3xl text-moraingy-gold/70">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-moraingy-ivory">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-moraingy-ivory/70">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-moraingy-obsidian">
        <div className="container-page max-w-3xl text-center">
          <SectionHeading
            eyebrow="Today"
            title="The Hall Is Being Built"
            subtitle="Verified biographies will be published one at a time, with sources and permissions."
          />
          <p className="mx-auto max-w-2xl leading-relaxed text-moraingy-ivory/75">
            The first records will follow the research and verification
            workflow: identity, evidence, family consent, cultural review,
            publication. When a fighter&apos;s image is unavailable, the record
            uses a respectful non-identifying treatment — never a fabricated
            photograph.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <ButtonLink href="/fighters">See Published Fighters</ButtonLink>
            <ButtonLink href="/community/submit-fighter" variant="secondary">
              Nominate a Fighter
            </ButtonLink>
          </div>
          <p className="mt-10 font-display text-sm italic text-moraingy-gold/80">
            {brand.preservationStatement}
          </p>
        </div>
      </section>
    </div>
  );
}
