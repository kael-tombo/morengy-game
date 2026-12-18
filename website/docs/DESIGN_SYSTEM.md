# DESIGN_SYSTEM — MORAINGY Website

Target: cinematic, heritage-proud, fighting-game identity. Original Malagasy identity; inspiration from Tekken / Sifu / Ghost of Tsushima presentation quality only — no copied layouts or assets.

## 1. Brand tokens (centralized in `lib/brand.ts` and `tailwind.config.ts`)

```ts
name: "MORAINGY"                      // provisional; single source of truth
tagline: "The Living Legends of Madagascar"
slogan: "Every Fighter. Every Region. Every Generation."
sloganAlt: "More Than a Fight. A Living Heritage."
```

### Palette (proposed, contrast-tested where used)

| Token | Hex | Usage |
|-------|-----|-------|
| `obsidian` | `#141A17` | primary surface (near-black green-tinted) |
| `deep-black` | `#090D0B` | page background, footer |
| `heritage-gold` | `#C09B55` | identity accents, titles, key interactions |
| `antique-bronze` | `#80663D` | secondary metallic detail, borders |
| `red-earth` | `#A74632` | combat energy, critical emphasis |
| `forest-green` | `#2F674D` | nature detail, positive/semantic states |
| `ivory` | `#E9DFCA` | primary text on dark |
| `stone` | `#9B9A90` | muted text, captions |
| `white` | `#FFFFFF` | high-emphasis only |

Rules: gold is rare (identity + selected states). Red is meaningful (combat, warnings). Green is semantic + nature. No flag-red/green gradient washes.

### Typography

- **Display (titles, fighter names)**: `Oswald` (condensed, cinematic, caps-optional) via `next/font/google`.
- **Serif accent (heritage quotes, biographies)**: `Source Serif 4` (editorial, warm).
- **Body**: `Source Sans 3` (readable, Latin-extended: Malagasy/French diacritics).
- Fluid scale: clamp-based (see `globals.css`). Max measure ~68ch for long-form.
- Fonts loaded with `next/font` (no CSS @import), `display: "swap"`, preload body.

### Spacing / radii / motion

- Spacing: Tailwind default 4px scale; sections `py-16 md:py-24`.
- Radius: `rounded-none` for structure, `rounded-sm` for cards (hard-edged, print-like), pills only for badges.
- Motion tokens: `--dur-fast: 150ms`, `--dur-base: 300ms`, `--dur-slow: 600ms`; easing `cubic-bezier(0.22, 1, 0.36, 1)`.
- All animation gated by `prefers-reduced-motion` (Framer Motion `MotionConfig reducedMotion="user"` + CSS fallback).

## 2. Component inventory (`components/`)

- `layout/`: `Navbar`, `Footer`, `LanguageSwitcher`, `MobileMenu`
- `ui/`: `Button`, `SectionHeading`, `Badge`, `StatusPill`, `Card`, `Divider`, `EmptyState`, `Notice` (cultural/verification notices)
- `home/`: `HeroHome`, `MissionSection`, `FeaturedFighters`, `Generations`, `DiasporaSection`, `FinalCTA`
- `fighters/`: `FighterCard`, `FighterSearch`, `FighterFilters`, `EvidencePanel`, `SourceList`, `VerificationBadge`
- `world/`: `RegionCard`, `RegionList` (accessible map alternative)
- `game/`: `FeatureStatusTable`, `ModeCard`, `ArenaCard`
- `media/`: `MediaGallery`, `MediaCard`
- `news/`: `NewsCard`, `ArticleBody`
- `roadmap/`: `RoadmapTimeline`, `PhaseCard`

## 3. Status / evidence system (visual language)

| Concept | Presentation |
|---------|--------------|
| Verification (IDENTITY_VERIFIED / UNDER_REVIEW / RESEARCH_CANDIDATE) | gold / bronze / stone pill |
| Activity evidence (e.g. "Documented competition in 2026", "Activity unknown") | red-earth tinted panel with source links |
| Game availability (AVAILABLE / IN_DEVELOPMENT / PROTOTYPE / PLANNED / VISION) | green / gold / bronze / stone / outline pills |
| Editorial status (RESEARCH_CANDIDATE etc.) | text + pill, never styled as playable roster |
| Fictional content | always labeled "Fictional" / "Proposed" / "Artistic reconstruction" |

## 4. Imagery rules

- Only assets present in `public/` are referenced (no broken links).
- Concept art generated for this project is labeled "Concept art — illustrative, not gameplay".
- No fabricated archival photos, no unapproved real-person likenesses, no hotlinked images.
- Portrait fallback: initial monogram on obsidian with gold ring (non-identifying treatment).

## 5. Accessibility commitments

- WCAG 2.2 AA target (contrast ≥ 4.5:1 text; gold `#C09B55` used only on dark backgrounds).
- Visible focus rings (`outline gold 2px offset`), keyboard-first menus/dialogs, semantic landmarks, skip link.
- Touch targets ≥ 44px on mobile; `aria` labels on all icon-only controls.

## 6. Motion language

- Hero: single staged reveal (title → sub → CTAs), max ~1.2s total.
- Scroll reveals: opacity+y ≤ 24px, once, with reduced-motion off-switch.
- No scroll hijacking, no infinite loops, no autoplay audio/video.
- Page content fully usable with JS/animation disabled (static HTML falls back gracefully).
