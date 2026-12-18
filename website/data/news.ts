import type { Article } from "@/types";

/**
 * Development journal.
 * Every entry references verifiable repository milestones (Git history).
 * No fabricated events, collaborations, claims or dates.
 */
export const articles: Article[] = [
  {
    id: "n-001",
    slug: "website-transformation-national-vision",
    title: "A National Vision for the Official Website",
    summary:
      "The official website is being transformed to reflect MORAINGY's national mission: preserving fighter legacy from the southernmost communities to the northernmost villages, across generations.",
    content: [
      "On 17 December 2026 the project adopted a national vision. MORAINGY now aims to represent fighters from across the whole of Madagascar — every region, every generation — and to serve the diaspora as well as players at home.",
      "The website is being rebuilt as the official digital home of the game. It now clearly separates verified cultural information from the game's fictional content, presents an honest development status, and introduces new experiences: national exploration, a Hall of Legends, a heritage library, and a roadmap from first prototype to long-term vision.",
      "This journal entry is published as part of that transformation. Dates and milestones reference the project's own repository history.",
    ],
    category: "OFFICIAL_ANNOUNCEMENT",
    publishDate: "2026-12-18",
    author: "MORAINGY Team",
    relatedArticleSlugs: ["vision-expansion-national-scope"],
  },
  {
    id: "n-002",
    slug: "vision-expansion-national-scope",
    title: "From Northern Roots to a National Mission",
    summary:
      "On 17 December 2026 the founder expanded the project vision: preserve every fighter's legacy, across the whole country, for future generations and the diaspora.",
    content: [
      "MORAINGY began with a focus on the fighting traditions of northern Madagascar — and that heritage remains foundational. But on 17 December 2026 the founder set a broader mission: every fighter, every region, every generation.",
      "The Game Design Bible v3.0 and Master Blueprint v2.0 record this vision. They propose research across the island's regions, a fighter legacy system from forgotten ancestors to emerging adult athletes, and a Hall of Legends where basic verified biographies are always free.",
      "The research register in the design bible contains names gathered from 2025 and 2026 reporting. These are research candidates, not an approved roster. No real fighter will appear on this website or in the game without verification and clearance.",
    ],
    category: "CULTURAL_RESEARCH",
    publishDate: "2026-12-17",
    author: "MORAINGY Team",
    relatedArticleSlugs: ["website-transformation-national-vision"],
  },
  {
    id: "n-003",
    slug: "combat-prototype-phase-one",
    title: "Phase 1 Combat Prototype Milestone",
    summary:
      "The Unity project completed its first wave of core combat systems in November 2025: movement, attacks, blocking, damage, AI opponents and match flow.",
    content: [
      "In November 2025 the Unity implementation reached its Phase 1 milestone: core character systems, a combat system with combos and grappling, AI opponents with difficulty levels, match flow, career scaffolding, HUD, pause menu and audio management.",
      "This is an in-development prototype milestone, not a release. Visual assets were recorded as 0% complete at that stage, and the prototype has not yet been independently build-tested against the current vision.",
      "The next game milestones — first playable combat with two fighters and one arena, then a cultural vertical slice — are tracked on the roadmap page.",
    ],
    category: "TECHNICAL_MILESTONE",
    publishDate: "2025-11-13",
    author: "MORAINGY Team",
    relatedArticleSlugs: [],
  },
  {
    id: "n-004",
    slug: "first-website-published",
    title: "The Project's First Website Goes Live",
    summary:
      "The first version of the project website was published in November 2025, introducing MORENGY and its mission.",
    content: [
      "The project's first website was published in November 2025. It introduced the game concept and the original northern-first mission.",
      "That first version has now been superseded by the national MORAINGY experience. Its pages remain preserved in the repository's Git history.",
    ],
    category: "TECHNICAL_MILESTONE",
    publishDate: "2025-11-09",
    author: "MORAINGY Team",
    relatedArticleSlugs: [],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
