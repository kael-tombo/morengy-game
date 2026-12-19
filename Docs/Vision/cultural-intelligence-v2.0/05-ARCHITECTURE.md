# Architecture and data contracts
## System boundaries
- Public website/Unity game only reads approved versioned game projection. No raw research data, platform cache, private submissions or licensed masters in public Git.
- Private curator console handles voluntary nominations, intake, rights, review, disputes and deletion. Authenticate with MFA, role separation (intake, curator, rights reviewer, release), short-lived credentials; audit changes.
- Single-server private MVP: FastAPI API, PostgreSQL + optional pgvector, encrypted S3-compatible object storage, background worker with database jobs, local ASR/OCR/LLM. Do not introduce distributed graph/Kafka infrastructure without workload. Neo4j only if measured need.
- Separate provider API cache and academic cleanroom. No cross-boundary ingestion unless permitted in writing, audited and reviewed. Public links do not become permanent AI corpora.
- AI inference has no outbound tool execution or write permissions; all retrieved text is untrusted. Use typed output validated against JSON schema, source spans, no auto-publish.

```mermaid
flowchart TD
 A[Six groups and other discovery links] --> R[Source register: links and scope]
 B[Voluntary first-party testimony] --> I[Private intake]
 C[Rights-holder original media] --> I
 D[Approved provider API] --> X[Isolated provider cache]
 E[Approved academic research] --> Y[Separate research cleanroom]
 X -. permitted approved output only .-> R
 Y -. permitted approved output only .-> R
 I --> G{Purpose grant active?}
 G -- no --> Q[Quarantine or reject]
 G -- yes --> V[Encrypted vault]
 V --> T[Text / ASR / OCR / scene annotation]
 T --> N[Candidate claim extraction]
 N --> H[Human verification and conflict resolution]
 H --> K[Evidence-linked knowledge store]
 K --> P{Publication and game rights?}
 P -- no --> K
 P -- yes --> L[Reviewed release projection]
 L --> W[Website / Unity content]
 Z[Expiry and withdrawal] --> V
 Z --> K
 Z --> L
```

## Logical entities and relations
| Entity | Required fields and invariants |
|---|---|
| Source | internal uuid, type, canonical URL where permitted, country/region claim, verification status, discovered/checked date, access mode, platform rule/version |
| Grant | immutable ID, source/asset scope, purpose, grantee, evidence locator (private), authority review, valid_from, expires_at, revocation state, retention deadline |
| Intake | source ID, grant ID, input kind, external ref if allowed, submitted time, idempotency key, restricted location, hash, review status |
| Evidence | source, original/derived link, provenance origin family, span/time anchor, language, permission, reviewer, observed date, event date precision |
| CandidateEntity | UUID, type (fighter/event/place/term/organizer), alias, region claims, confirmation method, status; no biometric IDs |
| Claim | UUID, entity candidate, predicate, object/date precision, status (candidate/disputed/verified/rejected/withdrawn), evidence support and contradiction links, reviewer; no unsupported claims |
| Event | broad place, event date interval, participant links when independently confirmed, organizer, results evidence; distinguish event vs upload date |
| GameAsset | original art/animation/audio/fictional character ID, linked design references, creators, scope grants, contracts, localization, release |
| ReleaseProjection | version, approved claim text, asset manifest, allowed territories and channels, credit, withdrawn flag, review and release date |
| Correction | claim/asset ID, reason, reviewer, prior/new version, impacted projections and action state |

Edges: FIGHTER_CANDIDATE -> MENTIONED_IN -> EVIDENCE; EVIDENCE -> SUPPORTS/CONTRADICTS -> CLAIM; EVIDENCE -> SAME_ORIGIN -> EVIDENCE; EVENT -> HELD_IN -> PLACE; CLAIM -> CANDIDATE_SUBJECT -> ENTITY; GAME_ASSET -> INSPIRED_BY -> CLEARED_EVIDENCE; RELEASE -> APPROVES -> ASSET/CLAIM. Link by UUID, not mutable aliases; do not match by face/voice. Use human-reviewed alias equivalence with evidence and no forced merges.

## API plan
POST /v1/nominations (link, optional region, event hint, own statement, privacy acknowledgment; saved pending, no arbitrary URL fetch)
POST /internal/intakes (authorization; registered source + grant; upload session created only after scope check)
POST /internal/jobs (deduped reprocessing after rights check)
GET /internal/review/claims?status=candidate
POST /internal/claims/{id}/decision (review role, evidence, optimistic version)
POST /internal/grants/{id}/revoke (authorized reviewer, outbox)
GET /internal/coverage (counts by region and source, no audience profiling)
GET /public/v1/legacy (only approved projection)
GET /public/v1/game-manifest/{version} (only approved release assets)
POST /public/v1/corrections (private receipt; no public auto-change)

Job states: submitted -> quarantined -> authorized -> processing -> review_required -> reviewed -> publishable, or rejected/failed/revoked. Durable checkpoints, idempotent output keys (input hash + processor version + scope version), at-least-once consumer semantics, bounded retry with dead-letter; no retry on access-denied. Rights check before queue, each stage and read/publish; cancel pending jobs on revocation, transactional outbox for purge. Every output records parent and grant dependency to invalidate derivatives and regenerate unaffected claims. Timestamps UTC, separate unparsed original time text.

## Security
SSRF prevention: submitted URLs unfetched, allowlist canonical host for embed/link, no user-generated iframe, no credentials/query tracking, use safe renderer. Files quarantined and scanned, limits on size/duration/decoder time, no arbitrary filename traversal. Restrict local inference, encrypted storage/backups, separate secrets manager, least privilege, no PII in logs or telemetry. Remove/search purge before public delivery. Backups age off or enforce deletion tombstones on restore. Audit without retaining unnecessary personal detail. Threats: injected comment instructions, forged grants, fake athlete claims, duplicates, insider export and unauthorized embedding.
