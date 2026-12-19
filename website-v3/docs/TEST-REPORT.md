# Test report

Run on 19 December 2026, Windows 11, Node 22.23.2, Next 16.4.6, Chromium 158 (Playwright 1.65), against a local production build.

| Check | Command | Result |
|---|---|---|
| Lint | `npm run lint` | Pass |
| Types | `npm run typecheck` | Pass |
| Unit tests | `npm test` | 165 passed |
| Build | `npm run build` | Pass |
| Browser tests | `npm run e2e` | 47 passed |
| Rhythm levels | `node scripts/sound-check.mjs` | Pass: no clipping, every instrument audible |
| Dependency audit | `npm audit` | 0 known vulnerabilities |
| Production build without approvals | `SITE_STAGE=production npm run build` | Refused, as intended |

## What the browser tests cover

- Every page in both languages, and every internal link found on them
- Real 404s for unknown pages, fighters, arenas, profiles and entries
- `noindex`, security headers, canonical and language links
- No store, download or trailer link
- Filters through the address, the back button, and without JavaScript
- Mobile menu focus, Escape and focus return; image dialog; skip link; combat ring by keyboard
- Fighter register: search without accents, filters, one source per person, private corrections only when the form is open
- Fighter explorer: choice, pose, comparison. Poster: all 37 names, each leading to its source
- Rhythm: silent until asked, instruments and tunes switch, plays on across pages, stops anywhere
- Combat loop: one turn, then rest
- Header stays visible without covering headings; main pages lead to the next; logo files and icons are served
- Practice ring: keyboard, held buttons, pause, result and rematch. Fighter and rhythm makers: limits, shared links, refused links, sound handed back to the sketches
- Forms: closed state, consent, invalid fields, kept text after a failure, stored submission with a reference
- Story contributions: closed state, wrong and look-alike links, reference, no outside request, nothing shown on public pages
- No sideways scroll or console errors at 360, 390, 768, 1024, 1440 and 1920 px
- axe rules for WCAG 2.0 to 2.2 A and AA on every template at 390 and 1440 px: no violations
- No running animation under reduced motion

## Load figures

Lab only. Cold cache, 390 px phone viewport, processor slowed 4x, 1.6 Mbit/s, 150 ms latency, one run, local server.

| Page | Largest paint | Layout shift | Script | Total |
|---|---|---|---|---|
| `/` | 1.4 s | 0 | 161 KB | 335 KB |
| `/game` | 1.3 s | 0 | 167 KB | 338 KB |
| `/fighters` | 1.2 s | 0 | 162 KB | 295 KB |
| `/music` | 1.2 s | 0 | 167 KB | 299 KB |
| `/legacy` | 1.2 s | 0 | 167 KB | 323 KB |
| `/legacy/register` | 1.1 s | 0 | 174 KB | 315 KB |

The script figure is almost entirely the framework.

## Not tested

- Real phones, Safari and Firefox. The Firefox and WebKit test browsers could not be downloaded on this connection
- The music by ear. The sound was measured, never listened to
- Screen readers. An automated scan is not a WCAG conformance claim
- Interaction delay (INP), which needs real visitors
- The webhook form store against a real provider, only against a stub
- A hosted deployment or a rollback

## Found and fixed during testing

- Prerendered English pages linked to `/fr/en` in the language switch
- Error messages inside field labels changed the name announced for the field
- The wordmark and language codes did not match their accessible names
- On phones the hero ring crossed the platform text; on small laptops it crossed the second action

Screenshots are in [evidence](evidence).
