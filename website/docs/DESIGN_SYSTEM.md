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
- No animation library. What may move, and why, is in §6.

## 2. Component inventory (`components/`)

- `layout/`: `Navbar`, `Footer`, `LanguageSwitcher`, `SkipLink`, `Wordmark`
- `ui/`: `LinkButton`, `Button`, `TextLink`, `BackLink`, `PageHeader`, `SectionHeading`, `StatusPill`, `Notice`, `SourceList`
- `news/ArticleArt`: one drawing per journal entry; a new entry needs one (a test checks)
- `community/OpenCircle`, `community/RecordPreview`, `ui/Ring`
- `fighters/FighterLedger`: fighters as a ruled list, name first
- `fighters/RegisterMap`, `fighters/RecordRing`: what is known, and what is not
- `world/IslandMap`: illustrative map; always paired with a text list
- `motion/`: `MotionRoot` (heading reveals), `Duel` (two drawn figures), `Exchange`, `CounterTrial`, `StylePicker`, `Road`, `Drum`, `Torch`; `useTravel`, `useNameMorph`, `useSlidingRows`; `Figures` draws and moves every figure
- `world/`: `Landscape` (one drawing per proposed arena, four lights), `Journey`, `RegionLocator`, `DiasporaRoutes`
- `forms/HandoffForm`: prepares a message and never claims to send it
- `pages/`: one client view per route; `app/**/page.tsx` holds metadata only

Layout rules: one `.shell` measure, hairline-ruled lists instead of card grids, numbers only for real sequences.

## 3. Status / evidence system (visual language)

| Concept | Presentation |
|---------|--------------|
| Status and evidence level | `StatusPill`: text with a square marker. Green exists, gold in progress, red disputed, hollow planned or unverified |
| Activity evidence (e.g. "Documented competition in 2026", "Activity unknown") | red-earth tinted panel with source links |
| Editorial status (RESEARCH_CANDIDATE etc.) | text + pill, never styled as playable roster |
| Fictional content | always labeled "Fictional" / "Proposed" / "Artistic reconstruction" |

## 4. Imagery rules

- Only assets present in `public/` are referenced (no broken links).
- Concept art generated for this project is labeled "Concept art — illustrative, not gameplay".
- No fabricated archival photos, no unapproved real-person likenesses, no hotlinked images.
- No portraits: the fighter's name set large takes their place.

## 5. Accessibility commitments

- WCAG 2.2 AA target (contrast ≥ 4.5:1 text; gold `#C09B55` used only on dark backgrounds).
- Visible focus rings (`outline gold 2px offset`), keyboard-first menus/dialogs, semantic landmarks, skip link.
- Touch targets ≥ 44px on mobile; `aria` labels on all icon-only controls.

## 6. Motion language

The ideas come from the game: the drum, the circle, the road.

- **Arrival:** the page title rises once (700 ms); on the map, the coast is drawn, then the places appear.
- **Scrolling:** section headings settle in once (16 px, 500 ms). Only `MotionRoot` hides anything, and only below the first screen, so pages are complete without JavaScript.
- **The fight:** each step sends one drum pulse through the circle; the crowd jumps when a strike lands. `Exchange` on the home page is the only thing that plays by itself: it has a pause button, stops off screen, and stops when a step is chosen.
- **Roads:** the fictional story fills as far as the reader has scrolled. The roadmap does not: its markers show real status, because a filling line would look like progress.
- **The drum (Heritage):** the fighters move only when the visitor strikes it. Sound is synthesised, plays only on a strike, and can be switched off.
- **The torch (Legends):** passed across four generations once, then held where the visitor puts it.
- **Landscapes (Home, Arenas, regions):** layers rise into place; changing the light recolours every layer over 700 ms.
- **Routes (Diaspora):** lines leave the island one by one. Only places named by a source.
- **The register (Fighters):** one dot per fighter, on the island when the area is documented and offshore when it is not. Filters shrink the dots left out and the remaining rows slide to their place.
- **A fighter's page:** the name travels from the list to the title (View Transitions; an ordinary link elsewhere). A circle closes as the record fills.
- **The journal (News):** entries on a road, each with a small drawing that restates one fact from the article and plays once. The drawing travels to the article's page. Long silences between entries are shown.
- **Community:** four places in the circle, called once in turn, then answering the pointer. The line from name to record stops where the work really is.
- **The nomination form:** on wide screens a preview fills in as the person types. It is hidden from screen readers, because it repeats the form.
- Never draw a figure to stand for a real person. Their name, place and dates carry the page.
- **Hover:** a gold rule is drawn under list rows; the region list and the map point at each other.
- **Reduced motion:** nothing moves by itself; every step and control still works.
- The figures are generic boxing shapes, not a record of Moraingy technique. Say so wherever they teach something.
- Landscapes are sketches of mood. Say they are not real venues or game images.
- No scroll hijacking, no parallax, no second self-playing element on a page.
