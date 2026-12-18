# WEBSITE AUDIT

Transformation entry audit of `website/`. Source audit v2.1 findings (A01–A14) are confirmed against current code; this file records the disposition.

## Baseline (S0)

- Branch: `feature/moraingy-website-transformation` created from clean `main` @ `4c1e5cb`.
- Node v24.22.1, npm 11.19.1.
- Build results recorded in WORKLOG.md (typecheck/lint/build commands and outcomes).

## Findings disposition

| ID | Severity | Finding | Disposition |
|---|---|---|---|
| A01 | P0 | Contact form simulated success with `setTimeout` | Fixed: honest unavailable state (no backend configured); no fake success possible. |
| A02 | P0 | Fighter records without evidence/rights fields; unverified legacy biographies presented as fact | Fixed: legacy entries removed from public dataset (preserved in Git history); public roster uses clearly labeled fictional fixtures; typed evidence/rights fields added. |
| A03 | P0 | News claims of collaborations/historians without sources | Fixed: news replaced with genuine development-journal entries referencing real repository milestones only. |
| A04 | P0 | Newsletter form with no submission integration | Fixed: removed; waitlist page with explicit unavailable state until provider configured. |
| A05 | P0 | Game page present-tense marketing of unshipped features | Fixed: feature status system (Available / In development / Prototype / Planned / Long-term vision) driven by evidence. |
| A06 | P1 | Placeholder "video" hero implying a trailer | Fixed: hero uses clearly labeled original concept art; no fake trailer. |
| A07 | P1 | Fighter search/filter local state only, no URL support | Fixed: `/fighters` supports `?q=`, `?region=`, `?generation=`, `?collection=` URL parameters; accent-insensitive search. |
| A08 | P1 | Old branding and dual origin sources in metadata | Fixed: centralized brand config, single metadata source, national positioning. |
| A09 | P1 | News card button without handler | Fixed: cards link to `/news/[slug]` article pages. |
| A10 | P1 | Footer generic platform roots, dead newsletter hash, unverified email | Fixed: verified GitHub repository link only; unverified socials/email removed; waitlist link. |
| A11 | P1 | No test/typecheck scripts | Fixed: added `typecheck` script; unit tests added (see TEST_REPORT.md). |
| A12 | P1 | About page cultural claims and timeline requiring review | Fixed: rewritten with sourced-or-labeled claims; fabricated timeline (Randriana etc.) removed. |
| A13 | P1 | Gallery descriptions implying named fighters and real venues | Fixed: media center rebuilt around 5 approved original concept assets with labels and attribution; historical/real imagery pending clearance is not published. |
| A14 | P2 | Northern-first visuals and naming | Fixed: national positioning, MORAINGY brand tokens, national region coverage. |

## Legacy fighter records

The previous six public fighter records (Randriana, Tsimihanta, Volamena, Andriamasy, Ravaka, Rabemananjara) were unverified legacy records mixing invented biographies, achievements and statistics. They have been removed from the public dataset. They remain recoverable from Git history (`data/fighters.ts` before this transformation). They must not be re-published without identity verification, source evidence and family/rights clearance (see FIGHTER_VERIFICATION.md).

## Remaining risks

- No backend/providers configured: contact, waitlist and nomination forms remain honestly unavailable.
- No real fighter media: public fighter pages use labeled fictional or placeholder visuals only.
- Localization copy is provisional English with architecture for MG/FR; translations require human review.
