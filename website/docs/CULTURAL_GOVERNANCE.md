# CULTURAL GOVERNANCE

Non-negotiable product constraints for all MORAINGY content, applied to the website and the game.

## Always

1. Respect historical fighters, living fighters, families and communities.
2. Verify significant cultural claims before publication.
3. Distinguish fiction from history at every level — including fictional game characters, story content and concept art.
4. Obtain appropriate publication and commercial permissions for real people (identity, likeness, voice, commercial usage).
5. Attribute photographs and other media.
6. Represent regional diversity nationwide — no overrepresentation of one region.
7. Include less-visible practitioners: village champions, mentors, organizers, women practitioners.
8. Allow correction of published information; honor withdrawal requests.
9. Document uncertainty where it exists; display research gaps honestly.
10. Protect private information — never in client bundles or public GitHub files.

## Never

1. Invent fighter biographies.
2. Invent sporting records or statistics.
3. Invent historical competitions or events.
4. Fabricate archival photographs.
5. Fabricate real fighter voices.
6. Claim unverified licensing or endorsement.
7. Use cultural stereotypes as substitutes for research.
8. Represent fictional assets as documentary evidence.
9. Turn memorial content into exploitative monetization.
10. Publish disputed, sensitive or private information without appropriate review.

## Website enforcement mechanisms

- Typed content model (`types/index.ts`) with `editorialStatus`, `ActivityEvidence`, `SourceReference` and `LicensedMedia`.
- Publication helpers filter to approved records only (`getPublishedFighters()`).
- Automated tests assert publication rules (`tests/data/content-integrity.test.ts`): only PUBLISHED records, only fictional characters today, no research-register names in public data, no fake "available" statuses, all media labeled.
- Media taxonomy with visible labels: ACTUAL_GAMEPLAY / DEVELOPMENT_BUILD / CONCEPT_ART / HISTORICAL_MEDIA / CULTURAL_DOCUMENTARY / OFFICIAL_TRAILER / ARTISTIC_RECONSTRUCTION.
- Honest unavailable states for contact, waitlist and nomination channels — simulated success is forbidden.

## Human review gates before production

- Malagasy linguistic review of the heritage statement and all MG content.
- Cultural practitioner review of concept artwork and cultural descriptions.
- Founder approval of the final brand spelling and any deployment.
