import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Legal Notice",
  description: "Legal notice for the MORAINGY website and project.",
  alternates: { canonical: "/legal" },
  robots: { index: false },
};

export default function LegalPage() {
  const year = new Date().getFullYear();

  return (
    <div>
      <PageHeader
        eyebrow="Legal"
        title="Legal Notice"
        subtitle="Clear boundaries: this is a game in development with a heritage mission, and this notice says what is and is not claimed."
      />
      <section className="section bg-moraingy-obsidian">
        <div className="container-page max-w-3xl space-y-8">
          <section className="card p-7">
            <h2 className="font-display text-lg font-semibold text-moraingy-gold">
              Project status
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-moraingy-ivory/75">
              {brand.name} is a video game in development. Nothing on this
              website constitutes an offer of a product, a release commitment
              or a delivery date. Roadmap content is planning only.
            </p>
          </section>

          <section className="card p-7">
            <h2 className="font-display text-lg font-semibold text-moraingy-gold">
              Intellectual property
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-moraingy-ivory/75">
              The game concept, fictional characters, original concept artwork,
              website design and written content are the project&apos;s original
              work. Traditional cultural practices themselves are not owned by
              this project and are never claimed as such. Third-party
              photographs, footage, music and recordings appear only with
              appropriate rights and attribution.
            </p>
          </section>

          <section className="card p-7">
            <h2 className="font-display text-lg font-semibold text-moraingy-gold">
              No endorsement
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-moraingy-ivory/75">
              Fictional characters on this website are not portrayals of real
              people. Mention of a cultural practice, region or historical
              context does not imply endorsement by any community, federation
              or institution. No fighter endorsement is claimed anywhere.
            </p>
          </section>

          <section className="card p-7">
            <h2 className="font-display text-lg font-semibold text-moraingy-gold">
              Liability
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-moraingy-ivory/75">
              Content is provided in good faith and corrected when errors are
              identified. External links are provided for reference; the
              project is not responsible for third-party content.
            </p>
          </section>

          <p className="text-center text-xs text-moraingy-stone">
            © {year} {brand.name}. All rights reserved. Contact and correction
            channels: see the Contact page.
          </p>
        </div>
      </section>
    </div>
  );
}
