# IMPLEMENTATION BACKLOG

Transformation of the MORAINGY website, executed in slices S0–S6 per the v2.1 playbook. S7 (production deployment) is intentionally blocked on founder approval.

Statuses: TODO / IN_PROGRESS / BLOCKED / IMPLEMENTED / VERIFIED / DEFERRED.

## S0 — Baseline

| ID | Task | Priority | Status | Evidence |
|---|---|---|---|---|
| T01 | Create feature branch from clean main | P0 | IMPLEMENTED | Branch `feature/moraingy-website-transformation` from `4c1e5cb` |
| T02 | Frozen install + baseline typecheck/build | P0 | IMPLEMENTED | Node 24.22.1; `tsc --noEmit` exit 0; Next 15.5.6 build, 10 routes static |
| T03 | Confirm source-audit findings A01–A14 | P0 | IMPLEMENTED | WEBSITE_AUDIT.md disposition table |

## S1 — Trust and truth fixes (P0)

| ID | Task | Priority | Status | Evidence |
|---|---|---|---|---|
| T10 | Remove simulated contact success | P0 | IMPLEMENTED | `/contact` shows honest unavailable state; no fake success path exists |
| T11 | Withdraw unverified legacy fighter records | P0 | IMPLEMENTED | Public data contains fictional fixtures only; legacy records remain in Git history |
| T12 | Replace unsupported news claims | P0 | IMPLEMENTED | `data/news.ts` references verified repository milestones |
| T13 | Remove fake newsletter form | P0 | IMPLEMENTED | `/waitlist` honest state; no unbacked forms |
| T14 | Honest game feature statuses | P0 | IMPLEMENTED | `FeatureStatus` system; nothing marked available |
| T15 | No fake trailer/placeholder video | P0 | IMPLEMENTED | Hero uses labeled concept art |
| T16 | Label all gallery/media items | P0 | IMPLEMENTED | Media center with kind labels |
| T17 | Dead links removed (footer socials, newsletter hash) | P0 | IMPLEMENTED | Verified GitHub links only |

## S2 — Design system, home, navigation, footer

| ID | Task | Priority | Status | Evidence |
|---|---|---|---|---|
| T20 | Centralized brand config | P0 | IMPLEMENTED | `lib/brand.ts` |
| T21 | Design tokens (palette, typography, motion) | P0 | IMPLEMENTED | `tailwind.config.ts`, `globals.css`, DESIGN_SYSTEM.md |
| T22 | National navigation + footer | P0 | IMPLEMENTED | `components/layout/*` |
| T23 | Cinematic 12-section homepage | P0 | IMPLEMENTED | `app/page.tsx` |
| T24 | Accessible skip link, focus states, reduced motion | P0 | IMPLEMENTED | `SkipLink`, `useReducedMotion` throughout, global focus styles |

## S3 — Game, arenas, media, roadmap

| ID | Task | Priority | Status | Evidence |
|---|---|---|---|---|
| T30 | `/game` with honest statuses | P0 | IMPLEMENTED | Feature status cards, development status table, FAQ |
| T31 | Arena concept collection | P1 | IMPLEMENTED | `data/arenas.ts` (13), all CONCEPT-labeled |
| T32 | `/media` with labeled gallery + lightbox | P1 | IMPLEMENTED | `MediaGrid` with focus management |
| T33 | `/roadmap` phases 0–7 | P1 | IMPLEMENTED | `data/roadmap.ts`, statuses evidence-driven |

## S4 — Fighters, world, legends

| ID | Task | Priority | Status | Evidence |
|---|---|---|---|---|
| T40 | Typed fighter domain model | P0 | IMPLEMENTED | `types/index.ts` |
| T41 | URL-backed search/filters | P0 | IMPLEMENTED | `/fighters?q=&region=&generation=&collection=` |
| T42 | Fighter profile pages | P0 | IMPLEMENTED | `/fighters/[slug]`, SSG, fictional/game data separated |
| T43 | National world (9 regions) + details | P0 | IMPLEMENTED | `/world`, `/world/[regionSlug]` |
| T44 | Hall of Legends page | P0 | IMPLEMENTED | `/legends` |
| T45 | Heritage page with evidence standards | P0 | IMPLEMENTED | `/heritage` |
| T46 | Publication denial tests | P0 | VERIFIED | `tests/data/content-integrity.test.ts` (17 tests pass) |

## S5 — Community, waitlist, contact

| ID | Task | Priority | Status | Evidence |
|---|---|---|---|---|
| T50 | Waitlist honest unavailable state | P0 | IMPLEMENTED | `/waitlist` |
| T51 | Nomination honest unavailable state | P0 | IMPLEMENTED | `/community/submit-fighter` (disabled reference form) |
| T52 | Contact honest unavailable state | P0 | IMPLEMENTED | `/contact` |
| T53 | Privacy policy + legal notice | P1 | IMPLEMENTED | `/privacy`, `/legal` |
| T54 | Community pathways page | P1 | IMPLEMENTED | `/community` |
| T55 | Diaspora page | P1 | IMPLEMENTED | `/diaspora` |

## S6 — Quality engineering

| ID | Task | Priority | Status | Evidence |
|---|---|---|---|---|
| T60 | Unit tests (search, filters, publication rules) | P0 | VERIFIED | 27/27 vitest tests pass |
| T61 | Typecheck + lint + production build | P0 | VERIFIED | `tsc --noEmit` clean; build succeeds, 25 routes |
| T62 | Metadata, sitemap, robots, canonical URLs | P0 | IMPLEMENTED | `app/sitemap.ts`, `app/robots.ts`, per-page metadata |
| T63 | Browser visual checks (desktop + mobile) | P0 | IN_PROGRESS | Screenshots recorded in TEST_REPORT.md |
| T64 | Accessibility review | P1 | IN_PROGRESS | Keyboard/semantics checks via browser |
| T65 | Performance measurements | P1 | IN_PROGRESS | Route sizes in build output; lab checks pending |
| T66 | Security review | P1 | IMPLEMENTED | No secrets, no client data exposure; `vercel.json` headers pending |

## Deferred / blocked

| ID | Task | Why |
|---|---|---|
| T70 | Real waitlist/contact/nomination backends | Requires provider configuration and founder approval |
| T71 | MG/FR translation publication | Requires human linguistic review |
| T72 | Real fighter publications | Requires verification, permissions, family clearance |
| T73 | S7 production deployment | Explicit founder approval required |
| T74 | E2E test suite (Playwright) | Environment lacks browser test runner; manual browser checks performed instead |

## How to pick up work

Read PROJECT_CONTEXT.md → FOUNDER_DECISIONS.md → this file → WORKLOG.md. Next highest-priority actionable tasks: T63/T64 completion, then T70 provider configuration when the founder approves a provider.
