# FOUNDER DECISIONS

Explicit founder decisions recorded from repository documentation. Engineering choices that are NOT founder decisions live in DECISION_LOG.md.

| # | Date | Decision | Source |
|---|------|----------|--------|
| D-01 | 2025-11-09 | Build a combat game like UFC or Def Jam for Malagasy culture, named MORENGY; objective: highlight Malagasy culture and remember all fighters, old and young, principally in northern Madagascar. Wanted GitHub repo, modern README, Next.js website, AI-assisted solo development, mobile-first release. | Master Blueprint v2.0 §1 |
| D-02 | 2026-12-17 | Review the project and extend it into a broader/bigger vision. | Master Blueprint v2.0 §1 |
| D-03 | 2026-12-17 | The goal includes preserving every fighter's legacy — fighters across the country, from south to north — for the diaspora. | Master Blueprint v2.0 §1 |
| D-04 | 2026-12-17 | **Focus only on the game.** Earlier standalone sports SaaS, marketplace, event platform and unrelated business proposals are historical brainstorming and are NOT reintroduced into active scope. | Master Blueprint v2.0 §1–2 |
| D-05 | 2026-12-17 | Save all project discussions inside the repository. | Master Blueprint v2.0 §1 |
| D-06 | 2026-12-17 | Project scope is now **national**, not limited to northern Madagascar. | Master Blueprint v2.0 §3 |
| D-07 | 2026-12-17 | **MORAINGY is the provisional public-facing brand spelling.** Repository names (MORENGY, morengy-game), package identifiers and routes stay unchanged until the founder resolves naming. | Master Blueprint v2.0 §1; master prompt §5 |
| D-08 | 2026-12-17 | The game combines entertainment and cultural mission: enjoyable independently of its educational importance; cultural mission authentic independently of commercial success. | Master Blueprint v2.0 §1 |
| D-09 | 2026-12-17 | Hall of Legends: free in-game museum. Basic biographies and remembrance are never paywalled or skill-gated. | Master Blueprint v2.0 §4 |
| D-10 | 2026-12-17 | Traditional Moraingy remains the foundational identity. Modern MMA, kickboxing and boxing are a separately categorized optional later division with separate rules; athletes must not be falsely labeled Moraingy practitioners. | Design Bible v3.0 §1, §4 |
| D-11 | 2026-12-17 | First playable target: two fighters, one arena, offline Android versus CPU. Existing Unity code must be evaluated before rebuilding. | Master Blueprint v2.0 §5 |
| D-12 | 2026-12-17 | Retain Unity/C# and URP subject to device tests. No premature Kubernetes, microservices or custom model training. Offline-first core; online services later. | Master Blueprint v2.0 §8 |
| D-13 | 2026-12-17 | 2027–2035 roadmap is an indicative planning horizon (proposed, gated). Planning targets, not guaranteed delivery dates. | Master Blueprint v2.0 §9; Design Bible v3.0 §6 |
| D-14 | 2026-12-17 | No pay-to-win, gambling mechanics or predatory monetization. Fair fighter/family licensing and benefit sharing. MIT license does not automatically clear art, music, likeness, voice, archives or AI training. Do not claim ownership of the cultural tradition itself. | Master Blueprint v2.0 §10 |
| D-15 | 2026-12-17 | Fighter names in the design bible roster are **research candidates only** — none is automatically a licensed playable game character. Verify identity, activity and permissions directly. | Design Bible v3.0 §1 |
| D-16 | 2026-12-17 | Languages: Malagasy foundational; French and English launch targets. Regional speech varieties progressively validated. | Master Blueprint v2.0 §6 |

## Interpretation guardrails (engineering derivations of founder decisions)

- The website must present the game's development status honestly (in development; no release, no demo, no trailer yet).
- The website must distinguish: verified evidence / community testimony / scholarly interpretation / disputed information / fictional game adaptation.
- The website must not expose unapproved research candidates as playable characters or as published biographies.
- Malagasy heritage statement ("Ny lovantsika, ho an'ny taranaka fara mandimby.") is provisional until linguistic review.
