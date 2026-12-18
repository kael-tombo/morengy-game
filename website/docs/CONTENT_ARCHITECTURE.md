# CONTENT_ARCHITECTURE — MORAINGY Website

Static validated content today; repository/adapter boundaries allow a future CMS or database.

## Entities (typed in `types/`)

| Entity | File | Notes |
|--------|------|-------|
| FighterRecord | `data/fighters.ts` | Domain model per spec §13; only RESEARCH_CANDIDATE records are published on the site, all with sources |
| ActivityEvidence | (in FighterRecord) | category + date + source link; date-based, no hardcoded "2026 = contemporary" logic |
| SourceReference | (in FighterRecord) | title, URL, publisher, date, claim supported |
| RegionRecord | `data/regions.ts` | Narrative exploration groups (9), verified intro + explicit `researchGaps[]` |
| ArenaConcept | `data/arenas.ts` | Proposed/fictional environments, labeled, linked to inspiration locations |
| RoadmapPhase | `data/roadmap.ts` | Phase 0–7 with `status` from evidence |
| Article | `data/news.ts` | Honest development journal entries |
| MediaAsset | `data/media.ts` | Labeled taxonomy; only existing files |
| Tradition (heritage) | `data/heritage.ts` | Practices with `evidenceLevel` per item |

## Publication rules (enforced in `domain/validation.ts` + tests)

1. A fighter whose `editorialStatus !== RESEARCH_CANDIDATE|UNDER_REVIEW|APPROVED|PUBLISHED` is never rendered.
2. `gameCharacter` data may only be present when `identityType === FICTIONAL_CHARACTER` or a licensed record exists — currently none; the site must show "No playable characters announced yet".
3. Every FighterRecord rendered publicly must have ≥ 1 source reference and an explicit activity state.
4. No stats are invented: research candidates have `attributes: null` (per Design Bible example).
5. Content marked `fictional: true` always renders a visible "Fictional / proposed" label.
6. Private rights data (consent, contacts) lives outside this repo; public records expose only `rightsStatus` summary strings.

## Localization

- Dictionaries in `locales/{en,fr,mg}/common.ts` (+ page namespaces as needed), typed `Dictionary` interface.
- Missing-key detection: type-safe dictionaries + dev-only console warning in `t()`.
- mg (Malagasy) content is marked `reviewStatus: "UNREVIEWED"` in the dictionary metadata and rendered with a discreet note where it appears as long-form text.
- Dates: `Intl.DateTimeFormat` per active locale.

## Sourcing & governance

- `SOURCE_REGISTER.md`: every public claim's source, claim supported, verification status.
- `FIGHTER_VERIFICATION.md`: per-name evidence state and open questions.
- `CULTURAL_GOVERNANCE.md`: binding rules mirrored from master prompt §37.
