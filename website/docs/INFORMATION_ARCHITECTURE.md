# INFORMATION_ARCHITECTURE — MORAINGY Website

## Navigation model

**Primary** (desktop nav + mobile menu):
Home · The Game · Fighters · Explore Madagascar · Hall of Legends · Media · News · Roadmap

**Secondary** (footer + utility): About MORAINGY · Cultural Heritage · Diaspora · Community · Submit a Fighter · FAQ · Contact · Credits · Legal & Privacy · Game Access

## Route map

```
/                                    Home (cinematic journey)
/game                                Game overview (status-honest)
/game/arenas                         Arena concepts (proposed, labeled)
/fighters                            Discovery: search + filters + collections
/fighters/[slug]                     Fighter record (evidence + sources)
/world                               National exploration (list-first, accessible)
/world/[regionSlug]                  Region record (verified + research gaps)
/legends                             Hall of Legends introduction
/heritage                            Cultural heritage education
/media                               Media center (labeled)
/news                                Development journal
/news/[slug]                         Article
/roadmap                             Phase 0–7, evidence-based statuses
/about                               About MORAINGY
/diaspora                            Diaspora experience
/community                           Contribution pathways
/community/submit-fighter            Nomination workflow (honest)
/faq                                 Frequently asked questions
/contact                             Contact (honest submission path)
/credits                             Credits
/legal                               Legal & privacy
/waitlist                            Game access status + notify path
/gallery          → 301 /media       (legacy)
```

## Content relationships

- Fighter ⇄ Region (origin), Fighter → ActivityEvidence → SourceReference
- Region → proposed Arena concepts (labeled fictional/proposed)
- Roadmap → phases (evidence-derived status only)
- Article → categories (development / fighter research / cultural research / announcements)
- MediaAsset → taxonomy (ACTUAL_GAMEPLAY / DEVELOPMENT_BUILD / CONCEPT_ART / HISTORICAL_MEDIA / CULTURAL_DOCUMENTARY / OFFICIAL_TRAILER / ARTISTIC_RECONSTRUCTION)

## SEO & structured data

- Unique titles/descriptions per route; canonical URLs; OG + Twitter cards (using real site URL env, not a claimed domain).
- `sitemap.ts` (only public, published content — research candidates excluded via editorialStatus).
- `robots.ts`.
- JSON-LD: `VideoGame` (development status), `Organization`, `Article` on news pages, `BreadcrumbList`. No Person schema for unapproved athletes.
