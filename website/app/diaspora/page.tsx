import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Diaspora",
  description:
    "MORAINGY's diaspora experience: connecting Malagasy families around the world with Madagascar through language, fighters, landscapes, music and traditions.",
  alternates: { canonical: "/diaspora" },
};

const audiences = [
  {
    title: "Malagasy families abroad",
    text: "A shared cultural reference point for families far from the island.",
  },
  {
    title: "Second-generation children",
    text: "A way for children born abroad to meet their heritage with curiosity, not obligation.",
  },
  {
    title: "Mixed-nationality families",
    text: "An introduction to Madagascar's traditions for every member of the family.",
  },
  {
    title: "Former fighters abroad",
    text: "A respectful place for the memory of those who practiced and carried the tradition.",
  },
  {
    title: "Diaspora communities",
    text: "Associations and communities can nominate fighters and contribute verified memories.",
  },
  {
    title: "International friends",
    text: "Anyone curious about Malagasy culture is welcome to discover it through play.",
  },
];

export default function DiasporaPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Across the Oceans"
        title="The Diaspora Experience"
        subtitle="MORAINGY is built so that a Malagasy child born abroad can discover where their family comes from — through language, fighters, landscapes, music and traditions."
      />

      <section className="section bg-moraingy-obsidian">
        <div className="container-page">
          <SectionHeading
            eyebrow="Who It Serves"
            title="Every Family, Every Generation"
          />
          <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map((item) => (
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
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="How It Works"
              title="Connection Through Play"
            />
            <ul className="-mt-4 space-y-4 text-sm leading-relaxed text-moraingy-ivory/75">
              <li>
                <strong className="text-moraingy-gold">Multilingual storytelling.</strong>{" "}
                Malagasy, French and English, with regional language respect.
              </li>
              <li>
                <strong className="text-moraingy-gold">Regional discovery.</strong>{" "}
                Children can explore the island their family came from.
              </li>
              <li>
                <strong className="text-moraingy-gold">Fighter remembrance.</strong>{" "}
                Families can nominate relatives and community figures for the
                Hall of Legends.
              </li>
              <li>
                <strong className="text-moraingy-gold">Family play.</strong>{" "}
                Offline, local experiences designed for shared screens and
                shared stories.
              </li>
            </ul>
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Later"
              title="International Competition"
            />
            <div className="card -mt-4 p-7">
              <p className="text-sm leading-relaxed text-moraingy-ivory/75">
                International online tournaments for diaspora communities are a
                long-term vision, proposed for the international edition —
                subject to resources and validation. Nothing about it is
                promised today.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-moraingy-ivory/75">
                We also make no claims about the size or distribution of the
                diaspora. Individual stories are only published with
                permission, one at a time.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-moraingy-obsidian">
        <div className="container-page max-w-3xl text-center">
          <h2 className="font-display text-3xl text-moraingy-ivory">
            Share a Memory, Nominate a Name
          </h2>
          <p className="mt-4 leading-relaxed text-moraingy-ivory/75">
            Do you know a Malagasy fighter — past or present, famous or
            forgotten — whose story should be preserved? The nomination path is
            open.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <ButtonLink href="/community/submit-fighter">
              Submit a Fighter
            </ButtonLink>
            <ButtonLink href="/world" variant="secondary">
              Explore Madagascar
            </ButtonLink>
          </div>
          <p className="mt-10 font-display text-sm italic text-moraingy-gold/80">
            {brand.heritageStatement}
          </p>
        </div>
      </section>
    </div>
  );
}
