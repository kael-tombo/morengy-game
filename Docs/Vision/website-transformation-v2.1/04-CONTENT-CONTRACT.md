# Content model and editorial contract
Application must enforce the model at build/publish and runtime access boundaries, not merely via client filtering.

## Entities
| Entity | Required fields | Public projection |
|---|---|---|
| PersonRecord (restricted) | opaque id, aliases, identity resolution state, historical/contemporary, evidenceRefs, rightsRefs, review decision, lastReviewedAt | approved name/alias, approved public biography, approved source links, safe region, reviewed date, qualified status |
| Evidence (restricted) | id, claimId, primary/secondary/oral history, source citation/URI, date, review notes, reviewer, retention classification | approved citation and attribution; never private interview recordings or addresses |
| Claim | id, subjectId, statement, time scope, evidenceIDs, confidence/contested, editorial state, reviewedAt | publish only approved claim in intended locale |
| GameCharacter | id, localized name, kind fictional/licensed adaptation, gameplay stats, gameplay status, designVersion, linkedPersonId only if licensed, clearedAssets | public game fiction/status and licensed links |
| RightsGrant (restricted) | subject/asset, grant scope, proof location, rightsholder, approved purposes, date, expiry/revocation, reviewer | no internal agreement; approved credit and license display if required |
| ActivityRecord | personId, asOfDate, eventDate, discipline, sourceRef, reviewedAt, status confirmed/unknown | activity label with as-of date and permitted citation |
| Region | canonical internal id, reviewed names/variants, coverage status | list of regions with data coverage flags, no speculative tradition |
| MediaAsset | id, source type, license/permission, approval, credit, mime, alt, derivative path | approved media derivative + type/credit/caption |
| Feature | id, status planned/prototyping/playtest/available/withdrawn, evidenceRef, build version for available, updatedAt | status & factual copy |
| LocalizedText | content id, locale, source revision, reviewer, approval, lastReviewedAt | approved locale or explicit fallback |

## State rules
Research → evidence checked → rights checked → editorial approved → public. Rejection/withdrawal returns to private. A real-person record cannot be published on the basis of a game concept alone. A rights grant for a documentary biography does not grant game/avatar/cosmetic use. Separate purposes (biography, likeness, voice, playable adaptation, marketing). Evidence and permissions remain independent. Expiry triggers automatic unpublish or hold. No raw personal data in public Git, client bundle, static data files, analytics or logs. Public artifact allowed only if clearance true, status approved, date not expired, locale approved and every associated asset cleared. Explicitly deny all malformed/unrecognized inputs.

## 2026 active fighter pipeline
1. Find candidates with dated public event, federation, club or athlete records; diaspora inclusion on documented connection, not guessed ancestry.
2. Distinguish traditional Moraingy participants from MMA, boxing, kickboxing, wrestling and other Malagasy combat athletes. Do not relabel disciplines.
3. Match person identity across sources; prefer first-party/organizer record plus independent support where available.
4. Confirm event dates in 2026 and whether evidence justifies active status as of review date. Do not infer current activity from an old event, rumor or social account.
5. Validate permissions and exact name, language, region, and whether subject wants portrayal in game. Record source and date per claim.
6. Publish only cleared profile. Missing data stays unknown. No ranking of people or implied official endorsement.

## Test fixtures (synthetic, not real athletes)
- fictional-demo-01: game concept, no person association; allowed when approved.
- synthetic-person-01: unpublished pending rights, despite evidence; denied.
- synthetic-person-02: approved biography, no playable permission; legacy only.
- synthetic-person-03: evidence only from 2024; activity 2026 unknown.
- synthetic-person-04: revoked rights at T; remove public derivative, metadata, search, cache and links.
The six existing and 31 research leads are not eligible by default. Do not put actual unpublished records into the public repo.
