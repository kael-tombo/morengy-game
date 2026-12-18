# FOUNDER DECISIONS

Explicit founder instructions, distinguished from proposed engineering choices. Latest first.

## Confirmed founder decisions

| # | Date | Decision | Source |
|---|---|---|---|
| F1 | 2025-11-09 | Build a combat game for Malagasy culture named MORENGY, to highlight Malagasy culture and remember all fighters, old and young, principally in northern Madagascar. Mobile-first, AI-assisted solo development, Next.js website, GitHub repository. | Master Blueprint §Founder discussion record |
| F2 | 2026-12-17 | Extend the project into a bigger, broader vision: preserve **all fighter legacy across the country**, from southernmost to northernmost Madagascar, across generations, including for the diaspora. | Master Blueprint v2.0 |
| F3 | 2026-12-17 | **Focus only on the game.** Broader SaaS/ecosystem proposals are historical brainstorming. | Master Blueprint v2.0 §1–2 |
| F4 | 2026-12-17 | Save all project discussion inside the repository. | Master Blueprint v2.0 |
| F5 | 2026-12-17 | Include Malagasy fighters still active in 2026 — only on appropriate verification and clearance. | Game Design Bible v3.0 |
| F6 | 2026-12-18 | Transform the existing website into the official digital home of the game, with national positioning, honest development status, fighter preservation, diaspora and heritage experiences. Save all work, images and diagrams into the repository. | Master transformation prompt |

## Provisional naming decision (pending founder confirmation)

- **MORAINGY** is the provisional public-facing brand spelling (national scope).
- **MORENGY** remains the legacy spelling used in repository names, package identifiers and deployment config.
- Brand strings are centralized in `website/lib/brand.ts`; changing the final spelling is a single-file change.
- No domain purchase, DNS change or repository rename without explicit approval.

## Proposed decisions from prior planning (not yet founder-confirmed)

| ID | Decision | Status |
|---|---|---|
| D1 | MORAINGY canonical display brand; MORENGY legacy mapping | provisional, in effect |
| D2 | Separate real-person legacy data from game-character data | in effect (data model) |
| D3 | Truthful statuses and durable actions before redesign | in effect |
| D4 | Existing Next.js application retained | in effect |
| D5 | MG/FR/EN localization, human-reviewed | locale architecture in place; translations provisional until review |
| D6 | Offline mobile-first combat slice before real-time online | game roadmap (Unity) |
| D7 | No production deployment during transformation | in effect |
| D8 | Reuse prior original concept imagery; new diagrams are wireframes only | in effect |

## Engineering choices (not founder decisions)

- Design tokens per the transformation prompt §7 palette.
- Routes per §8 of the transformation prompt; `/gallery` redirects to `/media` to preserve old URLs.
- Contact, waitlist and fighter nomination forms show explicit unavailable states until a real provider is configured (no simulated success).
- Fictional game characters are used as public roster fixtures until real fighter records pass verification and clearance.
