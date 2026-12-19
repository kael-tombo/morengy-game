# Facebook-first fighter legacy and game research pipeline
## 1. Opportunity and boundary
Facebook groups, pages, community videographers, event organizers, announcers, athletes and diaspora communities are a suggested high-priority source of material about the combat heritage. This is a discovery channel, not a source of automatically true or freely reusable data. Cross-check against organizer records, press, local practitioners and direct testimony. Do not assume that every group is public or every clip is archived.

## 2. Source discovery
Start with a human-led register. Search spelling variants Moraingy, Morengy, Moringy, Fanorolahy, Fagnorolahy, Fanorovavy (validate variants locally), plus locality names, tournaments, clubs, organizers, championship/event terms in Malagasy and French. Build a nationwide coverage matrix with north/DIANA, SAVA, Sofia, Boeny, Menabe, Atsinanana, Analanjirofo, central highlands, Anosy, Androy, Atsimo-Andrefana, other regions and diaspora. This is a discovery sampling frame, not an assertion of traditions in each place. Add official event pages and local media, not only groups. Interview relevant admins with approval.

Initial external leads:
- Tombok’ondry soman’ny Sambirano: a press interview names this group in association with match footage and commentator Tsaranazy Wallas. Group URL, visibility, ownership, current activity and permission are NOT verified. See SOURCES.md.
- “Morengy à Maroantsetra”: a 2018 personal blog credits this Facebook page; historic lead only. Current activity and exact URL unverified.
- Morengy Boxe Madagascar (YouTube): secondary discovery lead, not a Facebook group, channel content/rights not verified.
Do not invent links or membership counts. Ask founder for known group/page URLs to seed discovery.

## 3. Acquisition modes
| Mode | Input | Permitted output |
|---|---|---|
| Manual discovery | Human-viewable public links, with platform terms respected | Private source reference and minimal necessary notes |
| Community nomination | Submitted URL + region/context + submitter consent | Restricted candidate queue; not immediate publication |
| Partner donation | Original files provided directly by rights holder or authorized creator | Secure archival master if scope and proof confirmed |
| Public embed | Approved eligible public post/video | Lazy click-to-load embed with source credit and fallback, not a downloaded copy |
| Approved API integration | Specifically authorized platform access and permitted scope | Only fields/operations allowed; log consent and provenance |

No unauthorized scraping, bulk collection, sidestepping login or privacy restrictions, account sharing, automated group joins, harvesting member names/comments, or downloading/rehosting footage without appropriate rights. Meta's own guidance prohibits automated collection without permission. Legacy groups API is not a dependable access route; verify current authorized interfaces. Public embeds are distinct from permanent preservation. A group admin cannot necessarily grant all rights in a third party's footage, likeness, music or voice. Use direct authorized donations for offline preservation and creative use.

## 4. Restricted data model
- Source: id, platform, canonical URL, source kind, public/private/unknown, region coverage, date checked, verification status, contact workflow reference (private).
- Evidence: id, sourceId, eventDate and postedDate separately, date precision, claimed location, observed game-relevant facts, reviewer, source link, uncertainty, evidence hash for lawfully donated files only.
- FighterCandidate: pseudonymous internal id; aliases, discipline, claimed region, candidate associations and conflicts; no facial recognition or biometric identification; human confirmation.
- MatchEvent: event ID, participant links only when confirmed, location granularity, date, organizer, outcome evidence, independent references, uncertainty.
- MediaMaster: id, checksum, private storage location, format, duration, source, provenance, consent and expiry, rights by purpose, derivative references, retention policy.
- RightsGrant: evidence of authority, purpose (archival, internal analysis, public embed, rehosting, commercial game likeness, voice, music, marketing, ML training), territories, duration, expiry/revocation, reviewer; all denied by default until explicitly permitted.
- Claim: statement, evidence links, verification and editorial status, reviewed date, localized text approved for public projection.
- GameDerivation: design idea, source evidence, original asset and creator, rights scope, cultural review, build/version, public concept or implemented label.
Keep private research, donated files, raw transcripts, personal contact info and agreements outside public Git and website bundles. Git contains schema, synthetic tests, docs and approved public data only. Set role-based access, encrypted transport/storage, backups and restore checks, audit log, deletion and revocation rules. No children's identity/footage publication by default; heightened review and appropriate permissions for any exception.

## 5. Human-reviewed AI-assisted analysis
Process only original footage donated with analysis permission or otherwise authorized local media. Do not submit restricted material to third-party models without permission. Pipeline:
1. Intake, provenance, rights precheck and retention decision.
2. Dedupe lawful assets (SHA-256; optionally perceptual similarity with authorized footage), separate reposts from independent evidence.
3. Extract technical metadata and storyboard frames locally; record timestamps and uncertainty. Detect cuts, sports segment boundaries and camera changes.
4. Draft speech transcript with multilingual ASR where feasible; Malagasy/dialect recognition may be poor. Native reviewer validates names, dates, aliases, commentary, translation. OCR of event posters requires correction. Do not treat commentator speech as fact.
5. Computer vision interprets generic sports posture, rhythm, camera composition, arena layout, animation timing based on authorized material. Avoid identification by face/voice or creating a biometric database. Never infer athlete skill, real personality, ethnicity, private location or active status from visual appearance.
6. Curator creates evidence-linked claims, resolves conflicts, confirms discipline and identities through reliable witnesses. Post date does not establish match date; recent repost does not establish active 2026 status.
7. Rights and cultural review before public/production use. Design animation from original performances or licensed references; preserve separate rights for ML training (default not permitted).
8. Publish only approved derivative. Record links back to sources and correction/removal path. Exclude expired/revoked material; remove from website, search, cached copies, future releases and marketing as scope requires; document already-distributed build constraints.

Possible tools for a small solo workflow: local FFmpeg for authorized video metadata/clips, Whisper-compatible ASR as experiment, human Malagasy/French review, pose estimation on consented sport footage only, SQLite or PostgreSQL for internal structured metadata, encrypted object storage with backups for masters. No provider or model accuracy claimed. Evaluate a small sample before investing in ML. No face recognition, voiceprints, biometric reidentification or bulk profile collection.

## 6. Direct value for game production
| Research category | MORAINGY implementation |
|---|---|
| Authorized athlete testimony and documented match history | Hall of Legends entries and optional in-game narrative |
| Approved original sport motion references | Animation studies and original fictional character moves; not copying an existing commercial game |
| Original recordings with approved sound rights | Crowd ambience and locally reviewed musical direction |
| Regional environments reviewed by practitioners | Original arena concepts, art direction and contextual details |
| Verified interviews with historical and contemporary fighters | Accurate scripts, archive and cultural credits |
| Verified event records | Timeline, career inspirations without inventing real-person rivalries |
| Regional and diaspora outreach | Invitations to voluntary playtests and source contributions with separate consent |

## 7. 90-day founder-compatible pilot
Planning targets only, separate from actual launch commitments. Do not block first playable release on broad data collection.
- Days 1–7: founder supplies 10–20 known public group/page links; manually validate source types and contact appropriate organizers with approval; select three pilot regions and one diaspora contact channel; build empty private register. No posting or outreach without authorization.
- Days 8–21: target 20–40 manually reviewed source references and request 5–10 voluntarily donated clips. Record each right and date; no guarantee permissions. Trial transcription and review on 3 authorized clips.
- Days 22–45: curator review of candidate identities, regional gaps, provenance and claims; produce 3–5 fictional animation/environment references and up to 3 approved legacy entries if permissions allow.
- Days 46–90: integrate cleared material into website and optional game codex; collect opt-in feedback and correction reports. Independently continue playable game priorities.
- Ongoing: monthly review of link availability and rights expiry, voluntary regional partnerships and coverage dashboards, safe backups.
Metrics: source register completeness; percentage of claims backed by reviewed sources; percentage of media cleared by intended purpose; records with verified event dates; geographic coverage of reviewed sources (not populations); approved game derivations; corrections and response times. Never optimize for maximum scraping or force a quota if review/permissions fail.

## 8. Storage sizing and sprint boundaries
Illustrative: 50 donated videos × 10 minutes × 100 MB/minute = roughly 50 GB of masters; one separate copy and one backup roughly 150 GB total before proxies/transcripts. Actual size depends on bitrate and duration; confirm storage, bandwidth, privacy and retention first. Avoid retaining duplicates. Link-only items consume little storage but are not archived. No video copying from source just because it is public.
Pilot can be a private local register with assisted review. Build public contribution and embed features only when working submission backend and consent exist. Do not build a massive analytics platform. 
