# PROJECT CONTEXT

> Session restart protocol: read this file first, then FOUNDER_DECISIONS.md, IMPLEMENTATION_BACKLOG.md and WORKLOG.md.

## Mission

MORAINGY is a Malagasy-born combat video game dedicated to preserving, celebrating and transmitting Madagascar's traditional martial arts, fighters, cultural identities and sporting heritage. National scope: from the southernmost communities to the northernmost villages, east to west, across historical generations and the diaspora.

- **Primary brand (provisional):** MORAINGY
- **Subtitle:** The Living Legends of Madagascar
- **Slogan:** Every Fighter. Every Region. Every Generation.
- **Secondary slogan:** More Than a Fight. A Living Heritage.
- **Legacy spelling:** MORENGY (retained in repository names, package identifiers, routes)
- **Founder heritage statement (provisional, pending linguistic review):** Ny lovantsika, ho an'ny taranaka fara mandimby.

## Scope

- Focus is exclusively the video game and its supporting cultural experience.
- Earlier proposals for standalone sports SaaS, marketplaces, event platforms and unrelated businesses are historical brainstorming — not active scope.
- The website (`website/`) is the official public-facing digital home of the game. It is not a replacement for the Unity client (`Unity/`).
- No production deployment without explicit founder approval.

## Canonical documents (context precedence)

1. Latest explicit founder instructions (including the master transformation prompt).
2. `Docs/Vision/2026-12-17-GAME-DESIGN-BIBLE-v3.0.md`
3. `Docs/Vision/2026-12-17-MASTER-BLUEPRINT-v2.0.md`
4. Existing validated cultural and fighter records.
5. Current implementation and verified build results.
6. Older project documentation.
7. Engineering recommendations.

## Technology baseline (observed)

- Next.js 15 (App Router), React 18, TypeScript 5.6, Tailwind CSS 3.4, Framer Motion 11, Lucide React
- Static TypeScript content datasets (no CMS/database yet; repository boundary ready for later introduction)
- Unity game implementation preserved untouched (`Unity/`)
- Repository: github.com/kael-tombo/morengy-game

## Key constraints

- Never fabricate cultural, historical, sporting or product information.
- Never represent concept art as gameplay; label all media by type.
- Never show unverified real fighters as announced playable characters.
- No fake forms, fake downloads, fake metrics, fake progress bars, fabricated news.
- No private fighter/consent records in client bundles or public GitHub files.
- Basic Hall of Legends biographies and memorials are always free.
- Respect prefers-reduced-motion; WCAG 2.2 AA is a product requirement.
- Branding centralized in `website/lib/brand.ts` so the final spelling can change in one place.

## Website implementation status (see IMPLEMENTATION_BACKLOG.md)

Transformation executed in slices S0–S6 of the v2.1 playbook. S7 (production deployment) is blocked on founder approval by design.
