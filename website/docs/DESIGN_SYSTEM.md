# DESIGN SYSTEM

Implementation reference for the MORAINGY website. Source of truth: `website/tailwind.config.ts` and `website/app/globals.css`. Brand strings: `website/lib/brand.ts`.

## Color tokens

| Token | Hex | Usage |
|---|---|---|
| `moraingy.obsidian` | #141A17 | Primary surface |
| `moraingy.deep` | #090D0B | Deepest background (hero, footer) |
| `moraingy.gold` | #C09B55 | Heritage gold — identity, heritage, premium accents (selective) |
| `moraingy.bronze` | #80663D | Secondary metal accent |
| `moraingy.red` | #A74632 | Malagasy red earth — combat energy, critical emphasis |
| `moraingy.forest` | #2F674D | Forest green — nature, positive semantic states |
| `moraingy.ivory` | #E9DFCA | Primary light text on dark surfaces |
| `moraingy.stone` | #9B9A90 | Muted secondary text |
| `moraingy.white` | #FFFFFF | High emphasis, pure surfaces |

Status colors: `status.live` (#2F674D), `status.dev` (#C09B55), `status.planned` (#9B9A90), `status.vision` (#80663D).

Contrast rule: body text on dark surfaces uses ivory (#E9DFCA on #141A17 ≈ 12:1). Gold is never body text on dark without a darker companion treatment; gold labels use bronze (#80663D) on ivory surfaces.

## Typography

- Display: **Cinzel** (properly licensed, Google Fonts, SIL OFL) for the game title, hero headlines, fighter names, region titles, chapter headings.
- Body/UI: **Source Sans 3** (Google Fonts, SIL OFL) for biographies, documentation, news, navigation, forms.
- Character support: Cinzel is Latin-only; Malagasy/French/English are Latin scripts so all three languages are covered. Fallbacks: `Georgia, "Times New Roman", serif` (display) and `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` (body).
- Loading: `next/font/google` with `display: "swap"`, subsets `latin` and `latin-ext`.

## Spacing, radii, shadows

- Spacing: Tailwind default 4px scale. Section rhythm: `py-20 md:py-28`.
- Container: `max-w-6xl` for content, `max-w-7xl` for grids.
- Radii: `rounded-sm` (controls), `rounded-md` (cards), `rounded-full` (badges, pills).
- Shadows: soft near-black ambient shadows only; no glow-heavy treatment except the primary CTA.

## Motion

- Durations: fast 150ms, base 300ms, cinematic 800ms. Easing: `cubic-bezier(0.22, 1, 0.36, 1)` (ease-out-quint-like).
- Reveal-on-scroll only, `viewport={{ once: true }}`, always behind `useReducedMotion` from framer-motion. No infinite loops except a slow hero grain drift; no scroll hijacking; no animation required for navigation.

## Component inventory

Layout: `Navbar`, `Footer`, `SkipLink`. UI: `Button`, `SectionHeading`, `StatusBadge`, `MediaLabel`, `UnavailableNotice`, `EmptyState`, `Accordion`. Game: `HeroSection`, `FeatureStatusCard`, `ArenaCard`, `RoadmapPhaseCard`. Fighters: `FighterCard`, `FighterProfileHeader`, `FighterFilters`, `StatMeter`. World: `RegionCard`, `RegionListMap` (accessible list alternative to graphical map). Legends: `GenerationBlock`, `LegendCard`. Media: `MediaGrid`, `Lightbox`. Content: `NewsCard`, `SourceList`, `CulturalNotice`, `PageHeader`.

## Focus and interaction

- Visible focus ring: 2px gold outline with 2px offset on all interactive elements (`focus-visible`).
- Touch targets ≥ 44×44px on mobile.
- Dialogs trap focus and restore it on close; Escape closes.
- All form inputs have persistent labels and descriptive errors.

## Media presentation rules

- Every media asset displays a visible type label: CONCEPT ART, DEVELOPMENT BUILD, ACTUAL GAMEPLAY, HISTORICAL MEDIA, CULTURAL DOCUMENTARY, OFFICIAL TRAILER, ARTISTIC RECONSTRUCTION.
- Concept art never implies gameplay.
- Historical imagery is only shown after rights clearance; otherwise a labeled placeholder treatment.
