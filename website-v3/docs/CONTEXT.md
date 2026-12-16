# Context manifest

Branch `feat/website-recreation-v3`, created from `origin/main` at `1fa9d62`.

## Sources and precedence

1. Founder request and `Docs/Vision/website-recreation-v3.0/MORAINGY-GOD-MODE-WEBSITE-PROMPT-v3.0.md`
2. Repository facts: `Unity/`, `website/`, Git history
3. Master Blueprint v2.0, Game Design Bible v3.0, website v2.0 and v2.1 documents, 90-day plan
4. Assumptions, recorded in [DECISIONS.md](DECISIONS.md)

No `AGENTS.md` or `CLAUDE.md` exists in the repository.

## Facts checked in the repository

| Fact | Evidence |
|---|---|
| 20 C# scripts cover movement, combat, AI, career and UI | `Unity/Assets/Scripts` |
| No scenes, prefabs, models, animation, audio or project settings are tracked | `git ls-files Unity` |
| Four fictional fighter presets | `Unity/Assets/Resources/Fighters` |
| Perfect block 0.2 s, combo window 0.5 s, guard halves damage | `CombatSystem.cs`, pinned by a unit test |
| Concept art is 826 x 460 px, AI-generated, approval pending | `website-transformation-v2.0/ASSET_MANIFEST.md` |
| GitHub issues are enabled and public | GitHub |
| The previous site has no article, fighter or arena detail URLs | `website/app` |

## Contradictions and how they were resolved

| Conflict | Resolution |
|---|---|
| Status files say the code is "100% complete"; the 90-day audit says no build was verified | The site says "Code written, no verified build" |
| A comment in `FighterController.cs` describes dodge invincibility, but that block is empty | The site does not claim it |
| Online play at launch (2025 roadmap) against offline first (90-day plan) | The newer 90-day scope is used; online is listed as later |
| README focuses on the north; the Blueprint is national | National scope, with the roster gap in the south and east stated openly |
| MORENGY and MORAINGY | MORAINGY is used as a working title; approval is pending |
| Preset backstories compare a fighter to wildlife | Rewritten, because the v3 brief rules out exoticizing |

## Earlier attempts left untouched

- `origin/feature/moraingy-website-transformation`, an incremental v2 rebuild. Nothing was copied from it.
- Uncommitted work in the founder's main checkout (`website/`), including fighter data. It was not read into, or changed by, this candidate.

## Unknown, needs the founder

Final spelling, domain, native reviewers for Malagasy and French, form provider and retention period, concept art clearance, real state of the Unity project on the founder's machine.
