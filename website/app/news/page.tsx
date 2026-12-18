import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { NewsCard } from "@/components/news/NewsCard";
import { articles } from "@/data/news";

export const metadata: Metadata = {
  title: "Development Journal",
  description:
    "MORAINGY's development journal: real milestones from the project's history. No fabricated announcements, collaborations or dates.",
  alternates: { canonical: "/news" },
};

export default function NewsPage() {
  const sorted = [...articles].sort((a, b) =>
    b.publishDate.localeCompare(a.publishDate)
  );

  return (
    <div>
      <PageHeader
        eyebrow="Development Journal"
        title="News & Milestones"
        subtitle="A journal of what has actually happened in the project — every entry references verifiable milestones from the repository's own history."
      />

      <section className="section bg-moraingy-obsidian">
        <div className="container-page">
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            {sorted.map((post) => (
              <NewsCard key={post.id} post={post} />
            ))}
          </div>

          <div className="card mt-12 border-moraingy-bronze/40 p-6">
            <h2 className="font-display text-base font-semibold text-moraingy-ivory">
              Editorial policy
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-moraingy-ivory/75">
              This journal only reports what has verifiably happened.
              Outdated or superseded announcements are corrected or clearly
              archived. Upcoming plans live on the roadmap page — where they
              are labeled as proposals, not promises.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
