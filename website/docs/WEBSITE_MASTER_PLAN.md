# WEBSITE_MASTER_PLAN — MORAINGY Website Transformation

Date: 2026-12-18 · Branch: `feature/moraingy-website-transformation`

## 1. Objective

Transform `website/` from a generic, northern-Madagascar, partially fabricated marketing site into the official digital home of MORAINGY: a cinematic, national, culturally governed, honestly-labeled website for a video game in development.

## 2. Strategy summary

1. **Brand layer first**: centralized `lib/brand.ts` (spelling, slogans, palette keys, URLs) so the final MORENGY/MORAINGY decision is a one-line change.
2. **Honest data layer**: replace all fabricated content with the sourced research register (Design Bible v3.0), evidence states, and explicitly-labeled proposed/fictional content.
3. **Cinematic design system**: obsidian/gold/red-earth palette, display serif + condensed caps display + readable body, restrained motion, `prefers-reduced-motion` support.
4. **Routes**: build the target IA with legacy paths preserved or redirected.
5. **Localization architecture**: typed dictionaries (en/fr/mg) with language switcher, cookie/localStorage persistence, correct `lang`, unreviewed flags on mg content.
6. **Integrations**: honest states only — no simulated submissions. Nomination form posts to a documented mailto fallback + review-queue note; waitlist shows "not yet open" state with an email-based contact path.
7. **Quality gates**: `tsc`, `next lint`, Vitest unit tests for domain logic, production build, documented manual/visual review. Playwright E2E deferred with rationale (environment/install size) — see KNOWN_LIMITATIONS.md.

## 3. Page inventory (final)

### Primary navigation
| Route | Status |
|-------|--------|
| `/` | Rebuilt cinematic home (12 narrative sections) |
| `/game` | Rebuilt: overview, pillars, combat, modes, arenas, status, FAQ |
| `/game/arenas` | Arena concept collection (proposed/fictional, labeled) |
| `/fighters` | Fighter discovery: search + filters + collections |
| `/fighters/[slug]` | Fighter record pages (evidence, sources, rights status) |
| `/world` | National exploration: narrative regions + accessible list |
| `/world/[regionSlug]` | Region pages (verified info + explicit research gaps) |
| `/legends` | Hall of Legends introduction (free, museum-like) |
| `/media` | Media center (honest, labeled concept art / no fake screenshots) |
| `/news` | Development journal (honest entries) |
| `/news/[slug]` | Article pages |
| `/roadmap` | Phase 0–7 roadmap with evidence-derived statuses |

### Secondary navigation
| Route | Status |
|-------|--------|
| `/about` | About MORAINGY (mission, founder, name note) |
| `/heritage` | Cultural heritage education (evidence-leveled) |
| `/diaspora` | Diaspora experience |
| `/community` | Contribution pathways overview |
| `/community/submit-fighter` | Nomination form (honest review workflow) |
| `/faq` | FAQ |
| `/contact` | Contact (honest form → documented mailto fallback) |
| `/credits` | Credits |
| `/legal` | Legal & privacy |
| `/waitlist` | Game access: honest "in development" status + notify path |
| 404 | Custom not-found |

### Redirects (next.config)
- `/gallery` → `/media`

## 4. Execution phases (see IMPLEMENTATION_BACKLOG.md for task IDs)

- **Phase A — Discovery**: DONE (this audit).
- **Phase B — Target design**: docs in this folder.
- **Phase C — Foundations**: brand config, tokens, fonts, layout, nav, footer, locale architecture, UI primitives, content validation.
- **Phase D — Core website**: home, game(+arenas), fighters(+profiles), world(+regions), legends, heritage, roadmap.
- **Phase E — Supporting**: media, news(+articles), diaspora, community(+submit-fighter), faq, contact, credits, legal, waitlist, not-found.
- **Phase F — Functional integrations**: search/filter domain logic, shareable URL params, honest forms.
- **Phase G — Quality engineering**: tsc, lint, Vitest, build, visual review, perf/a11y checks.
- **Phase H — Release preparation**: docs, release checklist, final report.

## 5. Non-goals for this pass

- No CMS, database, or email provider integration (documented as future).
- No new image assets beyond existing SVGs + generated, clearly-labeled concept placeholders (no fabricated documentary images, no unapproved real-person likenesses).
- No gameplay footage or screenshots (none exist; the site must not pretend otherwise).
- No push to remote, no deployment, no DNS/domain changes.
