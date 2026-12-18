import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "About MORAINGY",
  description:
    "About MORAINGY: a Malagasy fighting game with a preservation mission. The game is the product; the heritage mission is its heart.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    title: "Pride",
    text: "A game Malagasy players and families can be proud of, worldwide.",
  },
  {
    title: "Respect",
    text: "Fighters, families and traditions are represented with consent and accuracy.",
  },
  {
    title: "Strength",
    text: "Responsive combat that stands on its own as entertainment.",
  },
  {
    title: "Memory",
    text: "Every documented fighter deserves remembrance — not only champions.",
  },
  {
    title: "Belonging",
    text: "The diaspora and the next generation find themselves in the story.",
  },
  {
    title: "Discovery",
    text: "Players meet regions, traditions and histories they never knew.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        eyebrow="About"
        title="A Game With a Mission"
        subtitle="MORAINGY is a combat game born from Madagascar's martial heritage — enjoyable as a game on its own, authentic in its cultural mission on its own."
      />

      <section className="section bg-moraingy-obsidian">
        <div className="container-page max-w-3xl">
          <SectionHeading eyebrow="Who We Are" title="Born in Madagascar. Built for the World." />
          <div className="prose-moraingy text-lg">
            <p>
              {brand.name} began in 2025 as MORENGY, a fighting game inspired
              by the combat traditions of northern Madagascar. In December
              2026 the founder expanded the vision:{" "}
              <strong className="text-moraingy-gold">
                preserve the legacy of every fighter, across the whole
                country, for every generation — including the diaspora.
              </strong>
            </p>
            <p>
              The project is developed by a solo founder with AI assistance,
              mobile-first, and grounded in research. The game itself is the
              product: there is no marketplace, no sports platform, no
              unrelated business — only the game and the heritage it carries.
            </p>
            <p>
              MORAINGY must be fun independently of its mission, and its
              mission must be truthful independently of its commercial
              success. That is why this website separates fiction from fact,
              labels concept art, publishes only verified stories, and never
              promises what does not yet exist.
            </p>
          </div>
        </div>
      </section>

      <section className="section border-y border-moraingy-gold/10 bg-moraingy-deep">
        <div className="container-page">
          <SectionHeading
            eyebrow="What We Carry"
            title="The Values Behind the Game"
          />
          <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((item) => (
              <div key={item.title} className="card p-6">
                <h3 className="font-display text-lg font-semibold text-moraingy-gold">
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

      <section className="section bg-moraingy-obsidian">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-5 font-display text-2xl text-moraingy-ivory">
              The Name
            </h2>
            <div className="prose-moraingy text-sm">
              <p>
                The provisional public brand is{" "}
                <strong className="text-moraingy-gold">{brand.name}</strong>;
                the legacy spelling {brand.legacyName} remains in repository
                names and technical identifiers. The final spelling is a
                founder decision — all brand strings are centralized so it can
                change in one place.
              </p>
              <p className="font-display italic text-moraingy-gold/80">
                &ldquo;{brand.heritageStatement}&rdquo; — provisional Malagasy
                statement, pending linguistic review.
              </p>
            </div>
          </div>
          <div>
            <h2 className="mb-5 font-display text-2xl text-moraingy-ivory">
              Scope Today
            </h2>
            <ul className="space-y-3 text-sm leading-relaxed text-moraingy-ivory/75">
              <li className="flex gap-3">
                <span aria-hidden className="mt-2 h-1 w-4 shrink-0 bg-moraingy-gold/60" />
                One video game, one website — no parallel products.
              </li>
              <li className="flex gap-3">
                <span aria-hidden className="mt-2 h-1 w-4 shrink-0 bg-moraingy-gold/60" />
                Offline, mobile-first combat as the first playable target.
              </li>
              <li className="flex gap-3">
                <span aria-hidden className="mt-2 h-1 w-4 shrink-0 bg-moraingy-gold/60" />
                A heritage archive that grows with verification, not deadlines.
              </li>
              <li className="flex gap-3">
                <span aria-hidden className="mt-2 h-1 w-4 shrink-0 bg-moraingy-gold/60" />
                Malagasy, French and English — translations reviewed by people.
              </li>
            </ul>
            <div className="mt-7">
              <ButtonLink href="/roadmap" variant="secondary">
                See the Roadmap
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
