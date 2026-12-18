# API and operational contract
Proposed interfaces; choose provider only after confirming existing hosting, data location constraints, budget, and maintainer capability. Prefer small first-party server handlers with durable store or managed email provider; no new platform for its own sake.

## Endpoints
| Request | Success | Failure |
|---|---|---|
| POST /api/waitlist {email,locale,consent,consentVersion} | 202 accepted if persisted/queued; generic response avoids email enumeration | 400 invalid, 429 throttle, 503 storage unavailable |
| POST /api/contact {name,email,category,message,privacyVersion} | 202 if durable message accepted with opaque reference | 400 invalid, 429 throttle, 503 unavailable |
| GET /api/public/fighters?region=&status=&q=&page= | 200 approved projection only; stable cursor or page | 400 malformed, 404 item absent |
| GET /api/public/features | 200 approved feature statuses | 503 if service not dependable; static fallback possible |

Use server-projected content in server components if static generation meets requirements; public REST endpoints are optional. Never expose restricted research content. Reject wrong content type, oversized body, invalid consent, and invalid locales. Example limits for review: email 254 characters, subject/category allowlist, contact message 2,000 chars, max request 16 KB; server enforcement. Validate origin/CSRF as appropriate to cookie use; do not accept arbitrary redirect URLs. Accessible spam prevention (honeypot + rate limit, escalation only if required). Store hashes or minimal rate-limit keys with short expiry; never log raw email/message.

## Waitlist lifecycle
A visitor grants purpose-specific consent; persistence uses unique internal id and normalized address policy; duplicate request yields same generic response. Outbox transaction or equivalent durable provider acceptance; send confirmation link with single-use expiring token stored hashed; opt-in changes from pending to confirmed. Missing consent cannot create subscription. Unsubscribe and deletion channels: idempotent and honored in delivery system. No contact-to-marketing conversion without separate consent. Do not promise confirmation email when outbox failed.

## Errors and observability
Use request correlation ID; log route, outcome class, elapsed time, no PII. Counts: accepted, confirmed, failures, deduplicated and opt-outs; aggregate analytics with no private email or fighter names as tracking properties. Alert on provider failure/abuse; retry bounded with backoff; store delivery errors in restricted system. Do not log credentials. Preview uses sandbox provider and fake test identities; production credentials never in client config. 
## Data retention
Draft policy for founder/legal review before collection: separate waitlist and contact purposes, minimize fields, set retention periods with owners, delete or anonymize on verified request, document backups and deletion lag. No legal compliance claim from this document. Publish actual privacy policy and operational contact only after review.
