# Content architecture and cultural verification
![Publication gate](diagrams/publication.svg)

## Bounded data
| Entity | Important fields |
|---|---|
| FighterResearch | id, aliases, identity/discipline evidence, location evidence, generation, candidate status, source IDs |
| Claim | claimId, subjectId, text, type, sourceIds, status, reviewer, reviewedAt |
| Source | title, source URL or archive ref, event date, publication date, access date, excerpt/claim notes |
| RightsRecord (private) | resource, subject, scope, permission status, expiry, reviewer, restricted proof |
| PublicFighter | id, slug, displayName, approved claims/locale variants, permitted media, approved public citations |
| GameCharacter | fighterId optional, fictional/real, game status, build reference, balance stats, licensed assets |
| Region/Arena | verified location, narrative group, label proposed/verified, evidence |
| Media | type, file, alt, creator, license, permitted use, attribution, approved state |
| Article/Milestone | authored copy, dates, release evidence, proposed status |
| Nomination (private) | minimum details, consent, review status, retention date, dedupe id |
Never put private data in public output, static generation artifacts, search index, sitemap, logs or client bundles. An ID alone is not authorization.

## States and invariant
Candidate -> sourced -> reviewed -> approved -> published -> corrected/withdrawn. Independently track evidence (competition date vs media vs unknown), editorial approval, profile publication permission, media permission, commercial likeness rights and game implementation. No playable status from evidence alone. Publication rejects absent mandatory fields, unapproved claims, unsupported media, expired rights and sensitive data. For real character: approved profile + applicable likeness/commercial rights + actual verified game build status. Unknown values remain null, not zero. For fictional: explicitly marked fictional; no real athlete claims.
## Research register
Canonical 31 candidates in ../2026-12-17-GAME-DESIGN-BIBLE-v3.0.md. Import only as research; verify links, claims and date. Zamany competition reported 2026; Rakopakopa documentary lead; Black Canon, Armand, Lalin, Mare Bala, Omar Bongo, Black Lido, Mahery, Ralava 2025 leads. Gou/Feno Kely MMA 2026 leads; Tolotra profile. Kickboxing candidates are distinct disciplines. Serpagnol/Doudou historical leads. The prior register has not been independently revalidated by this documentation pack. No need to make pending records public. Build approved-only editorial projection at build time or server-side; test draft exclusion with a planted synthetic fixture.

## Example TypeScript contract (adapt to actual code)
```ts
type ClaimState = "candidate" | "sourced" | "reviewed" | "approved" | "withdrawn";
type ActivityKind = "competition" | "media" | "historical" | "unknown";
type ActivityEvidence = { kind: ActivityKind; eventDate?: string; publishedAt?: string; sourceId: string };
type PublicFighter = { id: string; slug: string; displayName: string; identityType: "real" | "fictional"; disciplines: string[]; regionId?: string; generation: string; claims: ApprovedClaim[]; sourceIds: string[]; mediaIds: string[]; gameCharacterId?: string };
type ApprovedClaim = { id: string; localizedText: Record<string,string>; reviewedAt: string; sourceIds: string[] };
```
Prefer schema validation and testable deterministic extraction. Private consent only in authorized restricted storage. Version source and review metadata without exposing private proof. 
## Editorial operations
Nomination -> validate/dedupe -> human review -> independently corroborate → rights check → approve text/asset → build/test public projection -> publish after authorization. For withdrawal: unpublish, invalidate caches, remove search/sitemap/OG, rebuild and record timestamp. If sensitive media has ever entered Git history, escalate to repository owner for removal; never blindly rewrite history. Correct factual claims transparently. Separate community testimony, documented history, disputed claims and fictional adaptation.
## Localization
Shared stable IDs; locale-specific copy; fallback explicitly chosen and indicated where necessary; sensitive Malagasy translations reviewed by fluent practitioner. Avoid mixed language nav, date chaos and untranslated error strings. Source citations remain original.
