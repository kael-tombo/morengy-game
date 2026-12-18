import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { MediaGrid } from "@/components/media/MediaGrid";
import { mediaAssets } from "@/data/media";

export const metadata: Metadata = {
  title: "Media",
  description:
    "MORAINGY media center: original concept art with explicit labels. Gameplay footage and historical media appear only after they exist and are cleared.",
  alternates: { canonical: "/media" },
};

export default function MediaPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Media Center"
        title="Art & Media"
        subtitle="Every asset is labeled by type. Today the collection contains original concept art — gameplay footage and historical media will be added only when they exist and are cleared."
      />

      <section className="section bg-moraingy-obsidian">
        <div className="container-page">
          <div className="card mb-12 border-moraingy-bronze/40 p-6">
            <h2 className="font-display text-base font-semibold text-moraingy-ivory">
              Content types you will see here
            </h2>
            <ul className="mt-3 grid gap-2 text-sm text-moraingy-ivory/75 sm:grid-cols-2">
              <li>• Actual gameplay — only from verified builds</li>
              <li>• Development builds — work in progress</li>
              <li>• Concept art — like the pieces below</li>
              <li>• Historical media — after rights clearance</li>
              <li>• Cultural documentary — with attribution</li>
              <li>• Official trailers — only when a trailer exists</li>
              <li>• Artistic reconstruction — always labeled</li>
            </ul>
          </div>

          <MediaGrid assets={mediaAssets} />

          <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-moraingy-stone">
            These images are original concept artwork produced for the
            project&apos;s planning. They are not game footage, not photographs
            of real events, and not portrayals of real fighters. Cultural
            clothing, landscapes and objects are artistic interpretations
            awaiting Malagasy practitioner review.
          </p>
        </div>
      </section>
    </div>
  );
}
