# WEBSITE_AUDIT — MORAINGY Website (Phase A)

Date: 2026-12-18 · Branch: `feature/moraingy-website-transformation` · Baseline commit: `3864431`

## 1. Baseline state

- Repo: `kael-tombo/morengy-game`, branch `main` (clean; only untracked root `.gitignore` left alone).
- `website/` is a Next.js 15 App Router app: 8 routes (home, about, contact, fighters, gallery, game, news, not-found), 9 components, 4 static datasets, no tests, no docs folder.
- Previous production build succeeded (`build-output.log` committed in repo — junk, to be removed).
- No node_modules at audit time; lockfile present (`package-lock.json`).

## 2. What works

- Next.js 15 build (static prerender of all current routes).
- Basic responsive layout, mobile nav, Framer Motion reveals.
- Existing public SVGs: `icon.svg`, `logo.svg`, `logo-horizontal.svg`, `badge-champion.svg`, `pattern-malagasy.svg`.

## 3. Critical findings (P0)

| # | Severity | Finding | Evidence |
|---|----------|---------|----------|
| A1 | Critical | **Fabricated fighter dataset.** Six fighters (Randriana, Tsimihanta, Volamena, Andriamasy, Ravaka, Rabemananjara) have invented biographies, achievements, stats, signature moves and eras. No sources exist. Violates cultural governance ("Never invent fighter biographies / sporting records"). | `data/fighters.ts`, `data/timeline.ts` (invented 1820s–2024 events), `data/gallery.ts` (references nonexistent images) |
| A2 | Critical | **Fabricated historical timeline.** Timeline claims specific eras, tournaments and careers (e.g. "1820s Randriana's Era") with no sources. | `data/timeline.ts` |
| A3 | Critical | **Fake contact form.** `contact/page.tsx` simulates success after 1.5s without sending anything. Violates "Never simulate successful submission". | `app/contact/page.tsx:33-41` |
| A4 | Critical | **Misleading newsletter form.** News page renders a working-looking subscribe form with no backend. | `app/news/page.tsx:124-166` |
| A5 | High | **Misleading waitlist CTA.** "Join Beta Waitlist" links to /contact; "Beta testers get exclusive fighter skins" implies a program that does not exist. | `app/game/page.tsx:19,228-245` |
| A6 | High | **Obsolete positioning.** Whole site scoped to "northern Madagascar" ("The Spirit of the North"); founder decision D-03/D-06 requires national scope. | metadata, all pages |
| A7 | High | **False news content.** 6 articles dated 2024 announce development, name fabricated fighters, claim collaboration with "cultural experts from Madagascar" without evidence. | `data/news.ts` |
| A8 | High | **Broken gallery.** 12 gallery items reference `/gallery/*.jpg` files that do not exist in `public/`; also include fabricated fighter photography descriptions. | `data/gallery.ts` vs `public/` |
| A9 | High | **Fake "upcoming events" roadmap** (Q1 2025 mobile demo, community tournament with prizes, Q4 2025 early access, 2026 official release) contradicts verified status (game in early development, no release). | `app/news/page.tsx:180-209` |
| A10 | High | **No localization architecture.** English-only, hardcoded strings, `lang="en"` fixed. | `app/layout.tsx` |
| A11 | Medium | Metadata claims `https://morengy.com` and `/og-image.jpg` — domain not owned/configured, og-image missing. | `app/layout.tsx` |
| A12 | Medium | `next.config.ts` allows images from ANY host (`hostname: "**"`) — security/compliance risk. | `next.config.ts` |
| A13 | Medium | Google Fonts via CSS `@import` (render-blocking, no preconnect discipline). | `app/globals.css:6` |
| A14 | Medium | Emoji-driven design (💪⚡🎯🏟️🎬🎮📍) and heavy red/green gradients — conflicts with target art direction. | fighters/game/about pages |
| A15 | Low | `build-output.log` committed. Footer social links point to generic platform homepages. "contact@morengy.com" is an unowned domain mailbox. | repo root of website |
| A16 | Info | No `sitemap.xml`, no `robots.txt`, no 404 design, no `docs/` project memory, no tests. | — |

## 4. Content risk classification (existing datasets)

| Dataset | Verdict |
|---------|---------|
| `data/fighters.ts` | **Reject.** Fabricated people/records. Replace with sourced research register from Design Bible v3.0, all labeled RESEARCH_CANDIDATE with activity evidence + sources. |
| `data/timeline.ts` | **Reject.** Fabricated events. Replace with the verified, sourced roadmap/phase timeline. |
| `data/gallery.ts` | **Reject.** References missing files; fabricated subjects. Replace with honest media-center entries (concept art placeholders, clearly labeled). |
| `data/news.ts` | **Reject.** Fabricated claims/dates. Replace with honest development journal entries written 2026-12, grounded in repository history. |

## 5. Technical debt

- Several pages are `"use client"` at top level with no client-only need (fighters, news, contact) — defeats static optimization.
- `FighterCard` flip-on-click pattern is inaccessible (no keyboard support, click-to-flip hides content) — replaced.
- `HeroSection` "showVideo" renders an animated gradient placeholder labeled as video background — misleading.
- Metadata exports only in server components are respected; client pages cannot export metadata.
- No shared button/input components; tailwind classes duplicated everywhere.
- No semantic status/verification component exists for fighter data.

## 6. Preserve

- `Unity/` untouched.
- `Docs/Vision/`, `Docs/GDD/` untouched.
- Existing public SVG brand assets (will be reworked, originals kept until replacements approved).
- Existing routes where possible: `/about` → redirected conceptually to `/heritage`-style content or kept as About MORAINGY; `/gallery` → `/media`; keep `/fighters`, `/game`, `/news`, `/contact` paths stable.
- Package baseline (Next 15 / React 18) — no major upgrades without justification.

## 7. Baseline measurements

- Build: previous log shows successful static build (~102 kB first-load JS shared).
- Tests: none existed. Performance/LCP/INP: not previously measured (targets, not achievements).
