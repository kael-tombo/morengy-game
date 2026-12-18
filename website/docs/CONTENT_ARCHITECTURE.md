# CONTENT ARCHITECTURE

## Content entities (current)

| Entity | Location | Notes |
|---|---|---|
| Fighter | `data/fighters.ts` | Typed `FighterRecord`; public dataset publishes only `PUBLISHED` records; currently fictional fixtures only |
| Region | `data/regions.ts` | 9 narrative exploration groups |
| Arena | `data/arenas.ts` | 13 concept arenas, all labeled CONCEPT |
| Article | `data/news.ts` | Verified development journal |
| MediaAsset | `data/media.ts` | 5 original concept art assets with kind labels |
| RoadmapPhase | `data/roadmap.ts` | Phases 0–7 with statuses |
| GameMode / TraditionNote | `data/heritage.ts` | Modes with statuses; tradition research notes |

## Publication workflow (current state)

1. Content is authored in typed datasets with `editorialStatus`.
2. Pages read through repository helpers (`getPublishedFighters()` etc.) that filter to approved/published records.
3. Real-person fighters, historical media and unverified claims stay out of public data entirely.
4. Unit tests (`tests/data/content-integrity.test.ts`) enforce publication rules at build time.

## Future CMS/database boundary

The datasets sit behind repository-style helpers (`getPublishedFighters`, `getRegionBySlug`, `getArticleBySlug`, `getArenaBySlug`). Introducing a database or CMS later means re-implementing these helpers — pages do not import raw arrays directly.

## Rights management separation

Private records (consent documents, contact information, unpublished interviews, likeness agreements) are never placed in `website/data/` or `website/public/`, never referenced from client bundles, and never committed to public GitHub files. See `FIGHTER_VERIFICATION.md` for the verification workflow.

## Localization strategy

- Architecture: `LocalizedContent` type with `en` / `fr` / `mg` fields and `reviewStatus`; `resolveLocalized` helper for fallback.
- Current state: English copy only, typed for the three target languages.
- Missing translations are detected by the type system (optional fields), not silently invented.
- Human review required before publishing Malagasy or French content; provisional translations must be marked `reviewStatus: "provisional"`.
