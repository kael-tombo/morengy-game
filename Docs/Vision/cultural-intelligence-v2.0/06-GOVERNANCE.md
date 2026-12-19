# Governance, rights, quality and verification
## Purpose matrix (deny by default)
Disentangle permissions for minimal reference, temporary review, archive master, internal analysis (including transcription/LLM), external processor transfer, public link/embed, rehosting, quotation, likeness/name, voice, music composition/recording, commercial game, promotional use, ML training. Legal basis, platform terms, copyright and personal data obligations are separate; a checkbox cannot grant third-party rights. A research license never implies commercial use. Confirm Malagasy law with counsel, including Law 2014-038 of 9 January 2015 (data protection), CMIL requirements, applicable transfers and jurisdiction-specific obligations. Do not claim legal compliance from this design. Check copyright/likeness/music/performer permissions and obtain local legal review. No default minor identification/publication; elevated review and legally appropriate guardian/participant authorization for exceptions.

## Evidence statuses and review
- Lead: link only; possible source, not statement of fact.
- Candidate: explicit evidence-grounded claim, not publishable.
- Disputed: credible competing claim; no public assertion unless approved as responsibly framed uncertainty.
- Verified: trained human reviewer reviewed direct authoritative record or >=2 independent sources with context, checked provenance and precision; never a probability threshold alone.
- Cleared: distinct rights and cultural/editorial gate for intended publication/game purpose.
- Withdrawn: suppress promptly, re-review claims with other support, purge derivatives lacking authorization.
- Rejected: wrong, harmful, unnecessary, unsupported or outside scope; apply retention minimization.

No rankings or ratings of real fighters based on social comments, likes, footage or model outputs; no speculation on character, private history or injuries. Never construct identities from faces, voices, addresses, member lists, or relationship graphs. Athlete profiles should be voluntarily provided and human-verified. 2026 activity requires dated evidence of 2026 event participation/confirmation, not an upload/repost or a popular name. Respect regional terminology and unknown history.

## Quality gates
| Test | Acceptance criterion (proposed) |
|---|---|
| Evidence-grounded extraction | >=95% precision on reviewed pilot subset; measure recall, report sample |
| Alias merge | 0 automatic person merges; no false merges in adjudicated pilot sample |
| Language | report per-dialect CER/WER and name/date errors; abstain on low-quality transcript |
| Conflict | 100% labeled test conflicts retained; no silent overwrite |
| Permissions | 0 unauthorized reads, model sends, exports or public assets in negative tests |
| Retention | purge tests for expired grants, backups and indexes; known exceptions documented |
| Provenance | 100% public claims with reviewed evidence IDs and approved scope |
| Prompt injection | untrusted data never changes role, actions, grants or review status |
| Coverage | transparent regions and time windows, missing categories, unpublished sources; no national coverage assertion |
| Public leakage | 0 raw comments, raw media, private identities, contact info or draft data in website payload |

## Practical standard operating procedure
Before ingest: check source and platform route, consent/authority, rights, lawful basis, retention, content classification. Use minimal content; ask reviewer if unclear. During review: reconcile independent evidence, separate source text from paraphrase, preserve uncertainty, correct names/dates, avoid sensitive personal info. Before release: verify intended game/web/marketing scope, language, all relevant asset rights, approval and removal path. On revocation: block reads and future releases; invalidate search/cache/outbox; remove or alter affected web payload and future game builds; document shipped build limitations and remediation; preserve minimal audit as permitted. Design contact/privacy channel for rights holder and correction requests.
