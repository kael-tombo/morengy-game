# ASSET_MANIFEST — MORAINGY Website

## Existing assets (`website/public/`)

| File | Classification | Decision |
|------|----------------|----------|
| `icon.svg` | Existing brand mark (MORENGY-era) | Keep temporarily; rework planned (logo/wordmark brief below) |
| `logo.svg` | Existing logo | Keep temporarily |
| `logo-horizontal.svg` | Existing horizontal lockup | Keep temporarily |
| `badge-champion.svg` | Existing badge | Keep temporarily |
| `pattern-malagasy.svg` | Existing pattern | Keep temporarily (verify pattern origin before use) |

All existing assets are project-generated (authored in-repo, no license metadata). Source/author/license fields should be added for each (pending).

Since 2026-12-19 the site uses `app/icon.svg` (favicon) and a generated `/opengraph-image`. The `public/` files above are kept but no longer referenced; `logo-horizontal.svg` still says "The Spirit of the North", which contradicts D-06.

## Missing assets (production brief — do not block the website)

| # | Asset | Priority | Notes |
|---|-------|----------|-------|
| 1 | Official MORAINGY wordmark/logo (final spelling) | P0 | Blocked on founder naming decision; current SVGs used meanwhile |
| 2 | Favicon set (SVG + ICO + apple-touch) | P1 | Derive from current icon.svg |
| 3 | OG/social card (1200×630) | P1 | Obsidian + gold wordmark card |
| 4 | Hero artwork (national, cinematic, no real likenesses) | P1 | Original illustration or generated concept, labeled |
| 5 | Fighter silhouette portraits (abstract, non-identifying) | P2 | Monogram treatment acceptable interim |
| 6 | Regional landscape concept art (9 groups) | P2 | Generated concept only, labeled "Concept art" |
| 7 | Arena concept art (13 proposed arenas) | P2 | Labeled "Proposed environment concept" |
| 8 | Hall of Legends archive treatment (texture/type) | P2 | CSS/SVG interim |
| 9 | Wallpapers (desktop/mobile) | P3 | Post-launch of brand lockup |
| 10 | Trailer thumbnails | P3 | Only when a real trailer exists |

## Rules

- Generated images: only for fictional characters, abstract artwork, concept environments. Explicitly labeled "Concept art — illustrative, not gameplay". No fake documentary images, no unapproved real-person likenesses, no fabricated archival photos.
- Every asset records: id, path, type, source, author, license, usage, attribution, editorial status, alt text (see CONTENT_ARCHITECTURE.md).
- No hotlinking; no scraping fighter photographs.
