import Link from "next/link";
import type { Article, ArticleCategory } from "@/types";
import { formatDate } from "@/lib/utils";
import { CalendarDays, Tag } from "lucide-react";

export const CATEGORY_LABELS: Record<ArticleCategory, string> = {
  DEVELOPMENT_UPDATE: "Development update",
  FIGHTER_RESEARCH: "Fighter research",
  CULTURAL_RESEARCH: "Cultural research",
  GAME_DESIGN: "Game design",
  CHARACTER_DEVELOPMENT: "Character development",
  ARENA_DEVELOPMENT: "Arena development",
  TECHNICAL_MILESTONE: "Technical milestone",
  COMMUNITY_UPDATE: "Community update",
  OFFICIAL_ANNOUNCEMENT: "Official announcement",
};

/** Development journal card linking to the article page. */
export function NewsCard({ post }: { post: Article }) {
  return (
    <article className="card card-hover flex h-full flex-col p-6">
      <div className="flex flex-wrap items-center gap-3 text-xs text-moraingy-stone">
        <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-moraingy-gold">
          <Tag size={13} aria-hidden />
          {CATEGORY_LABELS[post.category]}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CalendarDays size={13} aria-hidden />
          <time dateTime={post.publishDate}>
            {formatDate(post.publishDate)}
          </time>
        </span>
      </div>
      <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-moraingy-ivory">
        {post.title}
      </h3>
      <p className="mt-2 flex-grow text-sm leading-relaxed text-moraingy-ivory/70">
        {post.summary}
      </p>
      <div className="mt-4">
        <Link
          href={`/news/${post.slug}`}
          className="text-sm font-semibold text-moraingy-gold transition-colors hover:text-moraingy-ivory"
          aria-label={`Read: ${post.title}`}
        >
          Read entry →
        </Link>
      </div>
    </article>
  );
}
