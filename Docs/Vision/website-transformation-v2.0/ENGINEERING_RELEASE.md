# Engineering, security and release specification
![Application layers](diagrams/architecture.svg)

## Baseline and migration
Inspect git status/branch, repo instructions and lockfile; inventory routes, assets, data, public claims and working integrations. Use package manager matching lockfile. Install reproducibly (npm ci if applicable), run recorded lint/typecheck/build, capture baseline failures; do not invent output. Check supported dependency versions and compatibility via official docs before changing. Keep existing React/Next/Tailwind unless concrete need. Preserve Unity untouched. Migrate route-by-route; legacy /about and /gallery remain reachable or redirected. Keep baseline screenshot set and compare.
## Runtime boundaries
Server-render static public content by default; client components only search/filter/map/media/dialog interactions. Typed content repository with static adapter, server-only review imports. Use public projection consumed by routes, sitemap and SEO. Optional CMS adapter only if necessary. Next Image or equivalent responsive sizes, WebP/AVIF, preload only critical asset; dynamic import map/video; no giant autoplay background. Store approved image metadata with data. Avoid microservices, Kubernetes, blockchain and redundant auth.
## Form behavior
![Nomination sequence](diagrams/nomination.svg)
Nomination fields nickname, locality/region optional, discipline, generation, public source URL, optional memory, relationship, contact permission, optional email only if needed, consent. No government IDs, raw archive uploads or personal address. Limit length and body size; reject invalid URL schemes; server-side schema; honeypot/rate limit and abuse monitoring; idempotency/duplicate detection; review queue with restricted access. Never fetch arbitrary user URLs from backend without SSRF controls. No automatic public record. 
Waitlist: minimal email, locale, optional platform, consent; configure real provider and unsubscribe, retention/deletion policy. In absence of provider, disable submission with truthful message or configured alternative. Success only after durable accepted response. Do not log email/text in shared analytics. Contact same secure behavior. 
## Testing and acceptance
| Test ID | Evidence required |
|---|---|
| T01 | npm lockfile install or actual package manager; lint/typecheck/build exit status |
| T02 | Home and every exposed route accessible via nav/deep link; old URLs preserved |
| T03 | Search accent-insensitivity, no hits, clear, URL restore, filter combination |
| T04 | Unpublished planted fixture absent from HTML, JSON/RSC payload, JS, sitemap, search |
| T05 | Pending/expired rights blocks media and game character; unknown activity not active |
| T06 | Region list accessible with JavaScript/map unavailable; no false venue claims |
| T07 | Nomination invalid payload rejected; valid configured backend accepted; unavailable truthful; no auto publish |
| T08 | Waitlist duplicates handled; provider failure visible; consent enforced |
| T09 | Locale navigation, metadata, fallback, long names; missing strings reported |
| T10 | Keyboard navigation, visible focus, dialog focus return, reduced motion and screen reader checks |
| T11 | Screenshots 375/390/768/1024/1440/1920; long names, empty states, image crop; no horizontal overflow |
| T12 | Performance lab environment and measurements; targets LCP 2.5s, INP 200ms, CLS 0.1 field p75, no lab claim of field compliance |
| T13 | Secret scan, dependency review, privacy review, approved asset rights, no fake media/metrics |
| T14 | Production build, environment template, preview verification, documented rollback |
## Release
Use feature branch and small commits with task IDs. Do not overwrite local user changes. Use approved host/preview; no domain/DNS or public deployment absent approval. Environment placeholders only. Record migration rollback: previous commit/preview, content snapshot, disable form feature flags, restore redirect map. Final report exact commands/results; screenshots paths; status implemented vs verified vs blocked. 
![Delivery gates](diagrams/release.svg)
