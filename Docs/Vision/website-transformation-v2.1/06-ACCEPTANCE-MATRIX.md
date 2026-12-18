# Release acceptance and evidence matrix
Every row needs an actual artifact or log. Current state: **not executed**. Requirements below are proposals, not observed tests.
| ID | Verification | Pass condition |
|---|---|---|
| T01 | Build baseline + frozen install | exact versions recorded; build, lint/typecheck pass or documented baseline issues explicitly resolved |
| T02 | Route smoke | every existing route HTTP 200 or intentional redirect; approved detail routes valid; unknown slug 404 |
| T03 | Contact provider failure | simulated 503; no success shown, accessible error, input preserved, no message lost silently |
| T04 | Contact acceptance | durable staging record and opaque reference; UI accurate; never logs message |
| T05 | Waitlist consent | unchecked/invalid rejected; valid persisted; duplicate generic; unsubscribe honored |
| T06 | No unauthorized publication | synthetic pending/expired/revoked records absent from HTML, API, RSS, sitemap, metadata, hydrated payload, generated image refs |
| T07 | Rights scope | approved legacy-only subject cannot appear in playable roster or marketing asset |
| T08 | Active 2026 | stale/no date produces unknown; confirmed fixture shows reviewed date and source; no unsupported athlete names |
| T09 | Feature truth | planned concept never has Play/Download claim; available feature has tested build evidence |
| T10 | Media provenance | concept labels visible, no AI portrait presented as authentic, unapproved asset blocked |
| T11 | Search/filters | deep link, Unicode names, back/forward, zero results, clear filter, invalid params handled |
| T12 | Locales | reviewed copy, correct lang metadata, fallback labeled; no fabricated Malagasy translations |
| T13 | Keyboard | no trapped focus except correct modal; visible focus; Escape closes menu/dialog; focus returns |
| T14 | Responsive | 360, 390, 768, 1024, 1440px; no overflow/overlap; no inaccessible map-only content |
| T15 | Reduced motion | no mandatory animation or autoplay under prefers-reduced-motion; controls not dependent on animation |
| T16 | Screen reader | headings, alt text, landmarks, named controls, form errors announced, state explicit |
| T17 | Contrast | WCAG 2.2 AA target; automated check and manual inspection of art overlays |
| T18 | Performance | proposed mobile preview budget LCP ≤2.5s, CLS ≤0.1, INP ≤200ms when field data available; lab protocol specified; results not claimed |
| T19 | Network degradation | throttled mobile connection, no auto video; essential text available; clear failed submission retry |
| T20 | SEO | origin canonical, appropriate locale alternates, no fake structured data, correct OG image, no private content indexed |
| T21 | Security | secrets scan, dependency risks reviewed, input abuse/rate limit, no PII logging, public projection denial tests |
| T22 | Visual | screenshots compared to design and reviewed by founder, distinct original UI |
| T23 | Rollback | restore prior artifact, feature kill switch and data-safe migration; staged rehearsal log |
| T24 | Editorial | sign-off for named people, claims, representations, credits and locale, no unresolved critical finding |

## Test layers
Unit: validation, status transition, rights expiry and projection. Integration: provider adapters using sandbox, form persistence, outbox, dedup and redaction. Browser: user journeys with desktop/mobile, locale, keyboard, offline-ish failures, links. Manual: cultural editor, rights reviewer, mobile device, visual and accessibility. CI: frozen install, lint, tsc, unit tests, build, minimal end-to-end; artifact screenshots and reports. Do not run real emails on CI. 
## Gate report template
Commit / environment / command / result / artifact URL / reviewer / time / remaining issues. Any P0 fails = NO-GO. P1 core experience requires release-specific fix or formal founder deferral if not trust-critical. Preserve status history and exact evidence.
