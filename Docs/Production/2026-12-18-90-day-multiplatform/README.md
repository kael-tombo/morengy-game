# MORAINGY — 90-day multiplatform production decision pack
**Version:** 1.0 | **Date:** 2026-12-18 | **Status:** proposed production baseline; founder approval and technical/platform gates pending.

**Founder instructions, captured verbatim**
1. “Unity vs godot”
2. “alternative”
3. “i have arround 3 month to ship this game and supporting Ps5 , PS4 , Mobile , PC”
4. “save all in the in the repo”

The new constraint changes the near-term priority: produce a small, original, culturally grounded, offline-first fighting game, from one codebase, for Android/iOS, Windows PC, PS4 and PS5. Target 18 March 2027; release dates depend on actual game readiness and store/platform approval. The broader heritage mission remains intact: Madagascar from south to north, multiple generations and disciplines where validated, diaspora, consent and fighter dignity.

## Documentation index
- [01 — Unity versus Godot](01-UNITY-VS-GODOT.md): comparison, scoring, licensing and preliminary stack.
- [02 — Alternative engines](02-ENGINE-ALTERNATIVES.md): complete shortlist, ecosystem and alternative fit.
- [03 — 90-day multiplatform launch plan](03-90-DAY-LAUNCH.md): scope, architecture, production schedule, performance, release and budget.
- [04 — Current repository audit and decision records](04-REPOSITORY-AUDIT-AND-DECISIONS.md): existing implementation evidence, conflicts, first 48 hours, acceptance gates.
- [05 — Official sources and evidence register](05-SOURCES.md): vendor documentation and caveats.
- [Architecture visual](diagrams/platform-architecture.svg) and [production critical path](diagrams/critical-path.svg).
- [Historical GDD v3.0](../../Vision/2026-12-17-GAME-DESIGN-BIBLE-v3.0.md), [master blueprint](../../Vision/2026-12-17-MASTER-BLUEPRINT-v2.0.md), [game-first roadmap](../../Vision/website-transformation-v2.1/08-GAME-ROADMAP.md), and [previous implementation roadmap](../../../IMPLEMENTATION_ROADMAP.md).

![Multiplatform architecture](diagrams/platform-architecture.svg)

## Executive decision
Unity 6 LTS + URP is the recommended candidate, leveraging the existing C# source instead of replacing it. Select the exact patch only after validating project compatibility, console packages/SDK access, and the lowest target device. Start PlayStation Partners and store onboarding now; investigate PS4 new-title eligibility for March 2027 rather than assuming it. Scope freeze at week 8. PC + Android are fallback first-release platforms if external approvals delay others. A well-tested first release and truthful status reporting are more important than declaring all platforms ready.

## Preservation notes
This pack retains the substantive content of the three chat responses, including their subjective scores, estimates, recommendations, diagrams (recreated as editable Mermaid/SVG), and uncertainties. It is structured rather than a byte-for-byte transcript; the original dynamic search-image widgets cannot be recovered as exact image binaries and are not represented as game screenshots. Visual direction may use existing [concept art](../../Vision/website-transformation-v2.0/ASSET_MANIFEST.md) under its recorded provenance. The repository is public: this pack contains project strategy, illustrative budgets and no personal financial information, secrets or restricted console documentation. Documentation does not establish a compiled build, licensing clearance, approvals, paid purchases or platform certification.
