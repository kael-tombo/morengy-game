# IMPLEMENTATION_BACKLOG — MORAINGY Website

Statuses: TODO · IN_PROGRESS · BLOCKED · IMPLEMENTED · VERIFIED · DEFERRED
Priorities: P0 Essential · P1 Important · P2 Expansion · P3 Future

## Phase A — Discovery

| ID | Title | Priority | Status | Evidence |
|----|-------|----------|--------|----------|
| A-01 | Repository & docs inspection | P0 | VERIFIED | WEBSITE_AUDIT.md, git log, docs read |
| A-02 | Website audit document | P0 | VERIFIED | website/docs/WEBSITE_AUDIT.md |
| A-03 | Baseline build check | P0 | VERIFIED | Previous build-output.log (baseline); fresh build runs in G-03 |

## Phase B — Target design

| ID | Title | Priority | Status | Evidence |
|----|-------|----------|--------|----------|
| B-01 | Master plan | P0 | VERIFIED | WEBSITE_MASTER_PLAN.md |
| B-02 | Design system | P0 | VERIFIED | DESIGN_SYSTEM.md |
| B-03 | Information architecture | P0 | VERIFIED | INFORMATION_ARCHITECTURE.md |
| B-04 | Content architecture | P0 | VERIFIED | CONTENT_ARCHITECTURE.md |
| B-05 | Asset manifest | P1 | VERIFIED | ASSET_MANIFEST.md |
| B-06 | Source register | P1 | IMPLEMENTED | SOURCE_REGISTER.md (reviews ongoing) |

## Phase C — Foundations

| ID | Title | Priority | Status | Acceptance |
|----|-------|----------|--------|------------|
| C-01 | Centralized brand config (`lib/brand.ts`) | P0 | TODO | All spelling/slogans/palette/URLs in one module; no hardcoded brand strings in pages |
| C-02 | Design tokens (tailwind config + globals.css) | P0 | TODO | New palette/fonts/motion tokens; no legacy morengy-* tokens left |
| C-03 | Fonts via next/font (Oswald, Source Serif 4, Source Sans 3) | P0 | TODO | No CSS @import; swap; Latin-extended coverage |
| C-04 | Root layout: metadata, skip link, lang attr, MotionConfig | P0 | TODO | Correct lang, reduced-motion honored |
| C-05 | Navbar + mobile menu (target IA) | P0 | TODO | All primary routes reachable; keyboard navigable |
| C-06 | Footer (secondary nav + honest social links) | P0 | TODO | No dead/placeholder social URLs |
| C-07 | Locale architecture (en/fr/mg dictionaries + switcher) | P0 | TODO | Switcher persists choice; `document.documentElement.lang` updated; mg flagged UNREVIEWED |
| C-08 | UI primitives (Button, Badge, SectionHeading, Card, Notice, EmptyState) | P0 | TODO | Reused across pages; a11y labels/focus |
| C-09 | Remove committed build-output.log + legacy junk | P2 | TODO | File deleted, repo clean |
| C-10 | Content validation module + tests | P0 | TODO | Rejects invalid/missing-source records |

## Phase D — Core website

| ID | Title | Priority | Status | Acceptance |
|----|-------|----------|--------|------------|
| D-01 | Home page (cinematic, honest status, 12 sections) | P0 | TODO | Sections per spec §9; no fabricated claims; CTAs valid |
| D-02 | The Game page (+ status table) | P0 | TODO | Feature statuses evidence-based; no fake availability |
| D-03 | Game arenas page | P1 | TODO | Every arena labeled proposed/fictional |
| D-04 | Fighter dataset (research register) | P0 | TODO | All records sourced, RESEARCH_CANDIDATE, attributes null |
| D-05 | Fighters discovery (search + filters + URL params) | P0 | TODO | Accent-insensitive search; filters incl. discipline/generation/type |
| D-06 | Fighter profile pages | P0 | TODO | Evidence, sources, rights summary; fiction/athlete separation |
| D-07 | World page (region groups, accessible list) | P0 | TODO | 9 narrative groups; no invented boundaries |
| D-08 | Region pages | P0 | TODO | Verified content + explicit research gaps |
| D-09 | Hall of Legends page | P0 | TODO | Museum tone; free-access statement |
| D-10 | Heritage page | P0 | TODO | Evidence-leveled tradition entries |
| D-11 | Roadmap page | P0 | TODO | Phases 0–7, statuses from evidence, no fake bars |

## Phase E — Supporting experiences

| ID | Title | Priority | Status | Acceptance |
|----|-------|----------|--------|------------|
| E-01 | Media center | P1 | TODO | Labeled taxonomy; no broken references |
| E-02 | News journal + article pages | P1 | TODO | Honest dated entries; categories; no fake events |
| E-03 | Diaspora page | P1 | TODO | Emotional, accurate, no unsupported diaspora claims |
| E-04 | Community page + submit-fighter form | P0 | TODO | Honest review workflow; validation; no fake success |
| E-05 | FAQ page | P1 | TODO | Answers grounded in current status |
| E-06 | Contact page (honest) | P0 | TODO | No simulated success; privacy notice |
| E-07 | Credits page | P2 | TODO | Real contributors only |
| E-08 | Legal & privacy page | P1 | TODO | Data minimization, corrections, no tracking claims |
| E-09 | Waitlist/game-access page | P0 | TODO | Honest "in development"; no fake counts |
| E-10 | Custom 404 | P2 | TODO | On-brand not-found |
| E-11 | Legacy `/gallery` → `/media` redirect | P2 | TODO | next.config redirect |

## Phase F — Functional integrations

| ID | Title | Priority | Status | Acceptance |
|----|-------|----------|--------|------------|
| F-01 | Search/filter domain module | P0 | TODO | Pure functions, unit tested |
| F-02 | URL-param shareable fighter filters | P1 | TODO | Search params round-trip |
| F-03 | Form validation (client + documented server posture) | P0 | TODO | Length limits, required fields, consent |

## Phase G — Quality engineering

| ID | Title | Priority | Status | Acceptance |
|----|-------|----------|--------|------------|
| G-01 | Vitest unit tests (search, filters, validation, status, locales) | P0 | TODO | Green suite, meaningful cases |
| G-02 | `tsc --noEmit` clean | P0 | TODO | Zero errors |
| G-03 | `next lint` clean | P0 | TODO | Zero errors/warnings |
| G-04 | Production build succeeds | P0 | TODO | All routes build; no broken imports |
| G-05 | Visual review at breakpoints (manual + screenshots if feasible) | P1 | TODO | No overflow; nav legible |
| G-06 | Accessibility spot checks (contrast, focus, semantics) | P1 | TODO | Findings recorded |
| G-07 | Performance notes (LCP/INP targets, measured when deployed) | P1 | TODO | Recorded in TEST_REPORT.md |
| G-08 | Playwright E2E suite | P2 | DEFERRED | Environment install cost; documented in KNOWN_LIMITATIONS.md |
| G-09 | Dependency audit note (`npm audit`) | P1 | TODO | Record findings + plan |

## Phase H — Release preparation

| ID | Title | Priority | Status | Acceptance |
|----|-------|----------|--------|------------|
| H-01 | Release checklist + known limitations | P0 | TODO | RELEASE_CHECKLIST.md, KNOWN_LIMITATIONS.md |
| H-02 | Final delivery report | P0 | TODO | All §40 sections with evidence |
| H-03 | Commit series (meaningful, grouped) | P0 | TODO | No secrets; Unity untouched |
