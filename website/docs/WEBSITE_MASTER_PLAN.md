# WEBSITE MASTER PLAN

The master plan for the MORAINGY website transformation lives in the repository's vision documentation; this file summarizes it and records what has been implemented.

## Canonical plan documents

1. `Docs/Vision/website-transformation-v2.0/` — original master prompt, experience spec, content architecture, asset manifest, diagrams.
2. `Docs/Vision/website-transformation-v2.1/` — source-audited migration playbook (slices S0–S7), screen contracts, content contract, acceptance matrix, execution prompt.
3. This `website/docs/` directory — implementation records: audit, backlog, decisions, worklog, tests.

## Plan summary

- **Strategy:** Transform the existing Next.js site into the official national digital home of the game — honest statuses, verified-only content, cinematic original design, accessible and fast.
- **Slices:** S0 baseline → S1 trust fixes → S2 design system/home/nav → S3 game/media/roadmap → S4 fighters/world/legends → S5 community forms (honest states) → S6 quality → S7 deployment (founder-gated).
- **Current state:** S0–S6 executed and documented; S7 awaiting explicit founder approval.

## Page inventory

See INFORMATION_ARCHITECTURE.md (24 routes + redirect).

## Design system

See DESIGN_SYSTEM.md (heritage palette, Cinzel/Source Sans 3/Bebas Neue, motion and focus rules).

## Content strategy

See CONTENT_ARCHITECTURE.md and CULTURAL_GOVERNANCE.md — typed domain model, publication gates, media labeling taxonomy.

## Technical decisions

See DECISION_LOG.md — centralized brand module, repository-helper content boundary, Vitest, route preservation with `/gallery` redirect.
