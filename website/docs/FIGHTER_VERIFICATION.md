# FIGHTER VERIFICATION

How a real fighter's story reaches the public website and the game. No real fighter is published until every applicable step is satisfied.

## Verification workflow

```
Nomination → Identity verification → Historical/activity research → Permissions
          → Content production → Cultural review → Publication (or Hall of Legends / playable roster)
```

1. **Identity verification.** Confirm the name, aliases, region, locality, discipline and that the person is the intended individual (or a verified historical figure). Adult eligibility checked for contemporary records.
2. **Historical/activity research.** Collect sourced evidence of competition or cultural activity. Activity states: DOCUMENTED_COMPETITION, DOCUMENTED_MEDIA_APPEARANCE, LAST_DOCUMENTED_BEFORE, HISTORICAL, UNKNOWN. The year 2026 is not hardcoded anywhere — evidence is date-based.
3. **Permissions.** For publication: publication approval from the fighter or family. For game characters: written likeness, voice and commercial usage permissions, separately.
4. **Content production.** Biography written from sources; achievements only as documented; no invented records.
5. **Cultural review.** Regional accuracy review by practitioners where possible.
6. **Publication.** Editorial status PUBLISHED gates rendering on the website.

## What this means today

- The research register (31 named candidates in the Game Design Bible v3.0) is a research register, not a roster and not a 2026 activity census.
- `data/fighters.ts` contains only fictional fixtures; the content-integrity tests fail the build if research-register names leak into public data.
- The six previously published legacy records (Randriana, Tsimihanta, Volamena, Andriamasy, Ravaka, Rabemananjara) were withdrawn. They contained invented biographies, achievements and statistics. They remain in Git history for archival purposes only — not as publication candidates.

## Data-model guarantees

- `identityType` separates REAL_PERSON from FICTIONAL_CHARACTER.
- `activityEvidence` carries status and sources; `editorialStatus` gates publication.
- `gameCharacter` separates fictional/balanced game data from factual biography.
- Private records (consent documents, contacts, unpublished interviews) live outside this repository's public tree, permanently.

## Correction and withdrawal

Fighters and families can request corrections via the Contact page; withdrawal requests are honored. Disputed content is withdrawn immediately pending review.
