# MORAINGY — Implementation Readiness Pack v2.1
**18 December 2026 | Status: proposed, repository-source audited | Scope: game website only**

This supplement translates [v2.0](../website-transformation-v2.0/README.md) into a release-ready migration specification against source snapshot `ccff3edfddd67c42d9dbe0066990d3256e770d7e`. It does not announce a release, authorize public fighter representation, or alter production. Read the [game design bible](../2026-12-17-GAME-DESIGN-BIBLE-v3.0.md) and [master vision](../2026-12-17-MASTER-BLUEPRINT-v2.0.md) first.

| Read in order | Artifact | Result |
|---|---|---|
| 1 | [Source audit](01-SOURCE-AUDIT.md) | Findings with file/line evidence and priorities |
| 2 | [Release slices](02-MIGRATION-PLAYBOOK.md) | Dependency-aware migration, gates and rollback |
| 3 | [Screen contracts](03-SCREEN-CONTRACTS.md) | Responsive layouts, CTA and states |
| 4 | [Content contract](04-CONTENT-CONTRACT.md) | Data and privacy, publication status, 2026 activity |
| 5 | [API contract](05-API-AND-SECURITY.md) | Durable opt-in and contact |
| 6 | [Acceptance matrix](06-ACCEPTANCE-MATRIX.md) | Testable requirements |
| 7 | [Implementation prompt](07-EXECUTION-PROMPT.md) | Copy-paste task orchestration |
| 8 | [Game-driven expansion](08-GAME-ROADMAP.md) | Playable milestones, content strategy, risks |
| 9 | [Decision log](09-DECISIONS-AND-WORKLOG.md) | Provenance, scope, unresolved choices |
| 10 | [Diagram sources](DIAGRAMS.md) | Editable Mermaid and rendered SVG |

## Visuals
![Desktop and mobile landing-page wireframe](diagrams/home-wireframe.svg)
![Publication safety boundaries](diagrams/content-boundary.svg)
![Release gates](diagrams/release-gates.svg)
![Fighter detail experience](diagrams/fighter-wireframe.svg)

Existing original concept imagery remains in the [v2.0 asset manifest](../website-transformation-v2.0/ASSET_MANIFEST.md). The new visuals are wireframes/architecture illustrations, not game screenshots or approved designs.

## Run the handoff
Create an implementation branch, audit HEAD and dependencies anew, then execute slice S0 and stop at the gate. Never treat a documented target as an implemented feature. No production deployment until founder approval.
