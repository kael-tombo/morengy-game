# Migration and release playbook
## Slices (estimate in focused solo developer days; not commitments)
| Slice | Work | Dependencies | Exit evidence | Effort |
|---|---|---|---|---|
| S0 | Establish baseline: branch, package lock, inventories, route crawl, screenshots, test runner, safe preview | None | Reproducible build/test log, audit disposition, no secrets | 1–2 |
| S1 | Withdraw misleading claims and fake success; strip dead links; introduce feature statuses and approved-only public content | S0 | A01–A05 and A13 pass; no real-person cards leak | 2–4 |
| S2 | Introduce home/nav/footer, tokens, responsive layout, locale-copy infra; route adapter | S1 | 360/768/1440px screenshots, keyboard, no broken links | 3–5 |
| S3 | Game detail, arenas, media and development roadmap powered by explicit feature evidence | S2 | Release statuses consistent across pages; concepts labeled | 2–4 |
| S4 | Roster/archive/search and country coverage map or list; fighter profile template; editorial projection | S1/S2 | Negative publication tests, safe empty state, approval fixture | 4–7 |
| S5 | Real waitlist and contact, submission confirmation, rate limit, privacy copy, verified outbound links | S1/S2 + approved provider | Success/error/duplicate/consent tests; staging data only | 3–5 |
| S6 | Localized copy, accessibility, low-bandwidth/performance, metadata, deployment rehearsal | S3–S5 | Acceptance matrix, visual review, rollback rehearse | 3–5 |
| S7 | Founder approval and production deployment | S6 + cultural/rights review | Explicit go/no-go, smoke checks, rollback ref | 1–2 |

Estimate 19–34 focused days excluding research/rights clearance, translations, game development and external dependencies. Parallel work possible only with stable interfaces. Priority is truth and functional UX over visual polish.

## Route migration
| Existing | Target | Migration |
|---|---|---|
| / | / | Replace hero and national scope copy; link game first |
| /about | /about | Cultural context and preservation mission; no unsupported historical claims |
| /fighters | /fighters | Verified playable roster / concept fighters; explicit status |
| none | /legacy | Optional in-game heritage companions, documented people only |
| none | /fighters/[slug], /legacy/[slug] | Separate identities and game characters; unknown slug 404 |
| /game | /game | Combat design, modes and verified build status |
| none | /arenas | Arena concepts and approved screenshots; list alternative to map |
| /gallery | /gallery | Media library, asset types, license and alt |
| /news | /news | Actual devlogs; no fabricated dates |
| none | /news/[slug] | Functional detail links |
| /contact | /contact | Durable contact or honest unavailable state |
| none | /waitlist | Specific game interest, consent; unavailable fallback |
| none | /privacy | Approved collection/retention/privacy terms |

Prefer route preservation. If locale routes introduced, use redirect or locale negotiation only after testing inbound links and canonical/hreflang. Never split SEO across MORENGY/MORAINGY without one canonical mapping. Existing code paths remain compatible until parity proven.

## Rollback
Pin pre-release commit and artifact; preview on isolated host and test datastore; keep migrations additive and reversible by feature flags. Take provider-managed backup before schema changes. Deploy artifact only after green gates; if publication boundary or submission failure, disable feature immediately, revert deployment, preserve accepted submissions without sending duplicate mail, rotate compromised secrets if needed. Confirm recovery via real checks. Avoid rewriting history or force push.
