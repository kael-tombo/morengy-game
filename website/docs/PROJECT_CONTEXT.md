# PROJECT CONTEXT — MORAINGY Website

> Session restart protocol: read this file, FOUNDER_DECISIONS.md, IMPLEMENTATION_BACKLOG.md and WORKLOG.md first.

## Mission (current, game-only scope)

MORAINGY is a Malagasy-born combat video game dedicated to preserving, celebrating and transmitting Madagascar's traditional martial arts, fighters, cultural identities and sporting heritage — from the southernmost communities to the northernmost villages, east to west, across historical generations.

- Primary working brand: **MORAINGY** — "The Living Legends of Madagascar"
- Slogans: "Every Fighter. Every Region. Every Generation." / "More Than a Fight. A Living Heritage."
- Repository identifiers (MORENGY, morengy-game, package names, routes) remain unchanged until founder resolves final naming. Brand spelling is centralized in `website/lib/brand.ts`.
- The project is national, not limited to northern Madagascar.
- The game itself is the product. Earlier standalone sports SaaS / marketplace / event platform proposals are historical brainstorming, NOT active scope.
- Website is the public-facing digital home of the game. It is not a replacement for the Unity client.

## Canonical documents (precedence order)

1. Latest explicit founder instructions (see FOUNDER_DECISIONS.md)
2. `Docs/Vision/2026-12-17-GAME-DESIGN-BIBLE-v3.0.md`
3. `Docs/Vision/2026-12-17-MASTER-BLUEPRINT-v2.0.md`
4. Existing validated cultural and fighter records
5. Current implementation and verified build results
6. Older project documentation (PROJECT_STATUS.md, CURRENT_STATUS.md, etc. — note these predate the national vision)
7. Engineering recommendations

## Technology baseline (observed, do not upgrade blindly)

- Next.js 15 (App Router), React 18, TypeScript 5.6, Tailwind CSS 3.4
- Framer Motion 11, Lucide React
- Static TypeScript content datasets (no CMS/database yet)
- Unity C# game code preserved in `Unity/` — out of scope for this transformation unless narrowly justified
- Website deploy target: Vercel (see `website/DEPLOYMENT.md`, `vercel.json`)

## Key constraints

- No fabricated fighter biographies, statistics, competitions, testimonies or historical photographs.
- No fake gameplay claims, fake download buttons, fake forms, fake signup counts or fake progress bars.
- Research-candidate fighters must be labeled as such; none is automatically a licensed playable character.
- Basic historical biographies and memorials must never require payment.
- Private consent, rights and research records must never be committed to this public repository.
- Preserve existing URLs where possible; introduce redirects only when necessary.
- No domain purchases, DNS changes or repo renames without explicit founder approval.
- Do not push to the remote without authorization (local commits are expected).

## Repo layout

```text
morengy-game/
├── Docs/Vision/           # canonical vision docs (v2.0 blueprint, v3.0 design bible)
├── Docs/GDD/              # game design documents
├── Unity/                 # Unity game implementation (preserved)
├── website/               # Next.js public website (this transformation)
│   ├── app/               # routes
│   ├── components/        # shared components
│   ├── data/              # validated static content datasets
│   ├── domain/            # pure domain logic (search, filtering, status) — unit tested
│   ├── lib/               # brand, helpers
│   ├── locales/           # en / fr / mg dictionaries
│   ├── types/             # typed domain models
│   ├── public/            # approved assets only
│   ├── tests/             # unit tests (Vitest)
│   └── docs/              # project memory (this folder)
└── *.md                   # older project docs (pre-national-vision, historical)
```
