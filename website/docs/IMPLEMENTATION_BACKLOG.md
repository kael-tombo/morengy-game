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
| C-01 | Centralized brand config (`lib/brand.ts`) | P0 | VERIFIED | All spelling/slogans/palette/URLs in one module; no hardcoded brand strings in pages |
| C-02 | Design tokens (tailwind config + globals.css) | P0 | VERIFIED | New palette/fonts/motion tokens; no legacy morengy-* tokens left |
| C-03 | Fonts via next/font (Oswald, Source Serif 4, Source Sans 3) | P0 | VERIFIED | No CSS @import; swap; Latin-extended coverage |
| C-04 | Root layout: metadata, skip link, lang attr, MotionConfig | P0 | VERIFIED | Correct lang, reduced-motion honored |
| C-05 | Navbar + mobile menu (target IA) | P0 | VERIFIED | All primary routes reachable; keyboard navigable |
| C-06 | Footer (secondary nav + honest social links) | P0 | VERIFIED | No dead/placeholder social URLs |
| C-07 | Locale architecture (en/fr/mg dictionaries + switcher) | P0 | VERIFIED | Switcher persists choice; `document.documentElement.lang` updated; mg flagged UNREVIEWED |
| C-08 | UI primitives (Button, Badge, SectionHeading, Card, Notice, EmptyState) | P0 | VERIFIED | Reused across pages; a11y labels/focus |
| C-09 | Remove committed build-output.log + legacy junk | P2 | VERIFIED | File deleted, repo clean |
| C-10 | Content validation module + tests | P0 | VERIFIED | Rejects invalid/missing-source records |

## Phase D — Core website

| ID | Title | Priority | Status | Acceptance |
|----|-------|----------|--------|------------|
| D-01 | Home page (cinematic, honest status, 12 sections) | P0 | VERIFIED | Sections per spec §9; no fabricated claims; CTAs valid |
| D-02 | The Game page (+ status table) | P0 | VERIFIED | Feature statuses evidence-based; no fake availability |
| D-03 | Game arenas page | P1 | VERIFIED | Every arena labeled proposed/fictional |
| D-04 | Fighter dataset (research register) | P0 | VERIFIED | All records sourced, RESEARCH_CANDIDATE, attributes null |
| D-05 | Fighters discovery (search + filters + URL params) | P0 | VERIFIED | Accent-insensitive search; filters incl. discipline/generation/type |
| D-06 | Fighter profile pages | P0 | VERIFIED | Evidence, sources, rights summary; fiction/athlete separation |
| D-07 | World page (region groups, accessible list) | P0 | VERIFIED | 9 narrative groups; no invented boundaries |
| D-08 | Region pages | P0 | VERIFIED | Verified content + explicit research gaps |
| D-09 | Hall of Legends page | P0 | VERIFIED | Museum tone; free-access statement |
| D-10 | Heritage page | P0 | VERIFIED | Evidence-leveled tradition entries |
| D-11 | Roadmap page | P0 | VERIFIED | Phases 0–7, statuses from evidence, no fake bars |

## Phase E — Supporting experiences

| ID | Title | Priority | Status | Acceptance |
|----|-------|----------|--------|------------|
| E-01 | Media center | P1 | VERIFIED | Labeled taxonomy; no broken references |
| E-02 | News journal + article pages | P1 | VERIFIED | Honest dated entries; categories; no fake events |
| E-03 | Diaspora page | P1 | VERIFIED | Emotional, accurate, no unsupported diaspora claims |
| E-04 | Community page + submit-fighter form | P0 | VERIFIED | Honest review workflow; validation; no fake success |
| E-05 | FAQ page | P1 | VERIFIED | Answers grounded in current status |
| E-06 | Contact page (honest) | P0 | VERIFIED | No simulated success; privacy notice |
| E-07 | Credits page | P2 | VERIFIED | Real contributors only |
| E-08 | Legal & privacy page | P1 | VERIFIED | Data minimization, corrections, no tracking claims |
| E-09 | Waitlist/game-access page | P0 | VERIFIED | Honest "in development"; no fake counts |
| E-10 | Custom 404 | P2 | VERIFIED | On-brand not-found |
| E-11 | Legacy `/gallery` → `/media` redirect | P2 | VERIFIED | next.config redirect |

## Phase F — Functional integrations

| ID | Title | Priority | Status | Acceptance |
|----|-------|----------|--------|------------|
| F-01 | Search/filter domain module | P0 | VERIFIED | Pure functions, unit tested |
| F-02 | URL-param shareable fighter filters | P1 | VERIFIED | Search params round-trip |
| F-03 | Form validation (client + documented server posture) | P0 | VERIFIED | Length limits, required fields, consent |

## Phase G — Quality engineering

| ID | Title | Priority | Status | Acceptance |
|----|-------|----------|--------|------------|
| G-01 | Vitest unit tests (search, filters, validation, status, locales) | P0 | VERIFIED | Green suite, meaningful cases |
| G-02 | `tsc --noEmit` clean | P0 | VERIFIED | Zero errors |
| G-03 | `next lint` clean | P0 | VERIFIED | Zero errors/warnings |
| G-04 | Production build succeeds | P0 | VERIFIED | All routes build; no broken imports |
| G-05 | Visual review at breakpoints (manual + screenshots if feasible) | P1 | VERIFIED | No overflow; nav legible |
| G-06 | Accessibility spot checks (contrast, focus, semantics) | P1 | IMPLEMENTED | Findings recorded — structure and contrast checked; no screen-reader test |
| G-07 | Performance notes (LCP/INP targets, measured when deployed) | P1 | IMPLEMENTED | Recorded in TEST_REPORT.md — bundle sizes recorded; field metrics need a deployment |
| G-08 | Playwright E2E suite | P2 | DEFERRED | Environment install cost; documented in KNOWN_LIMITATIONS.md |
| G-09 | Dependency audit note (`npm audit`) | P1 | VERIFIED | Record findings + plan — see TEST_REPORT.md |

## Phase H — Release preparation

| ID | Title | Priority | Status | Acceptance |
|----|-------|----------|--------|------------|
| H-01 | Release checklist + known limitations | P0 | VERIFIED | RELEASE_CHECKLIST.md, KNOWN_LIMITATIONS.md |
| H-02 | Final delivery report | P0 | VERIFIED | All §40 sections with evidence — WORKLOG.md session 2 |
| H-03 | Commit series (meaningful, grouped) | P0 | VERIFIED | No secrets; Unity untouched |

## Next

| ID | Title | Priority | Status | Acceptance |
|----|-------|----------|--------|------------|
| N-01 | Provide a project mailbox | P0 | BLOCKED (founder) | `NEXT_PUBLIC_CONTACT_EMAIL` set, so people can ask privately for corrections or removal |
| N-02 | Open the ten unread sources by hand | P0 | TODO | Every register source read or replaced |
| N-03 | Linguistic review of Malagasy text | P0 | BLOCKED (reviewer) | `LOCALE_REVIEW.mg` set to REVIEWED |
| N-04 | Audit the Unity scripts in a real project | P0 | IN PROGRESS: audited by reading, project and arena written, not yet opened in Unity | Scripts compile in Unity; two fighters move in one scene |
| N-05 | Translate evidence labels and source claims | P1 | TODO | No English passages on French fighter pages |
| N-06 | Final name and logo | P1 | BLOCKED (founder) | Spelling decided; wordmark drawn |
