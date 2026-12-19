# TEST REPORT — 2026-12-19

Environment: Windows 11, Node 22, Next.js 15.5.31, production build served locally, headless Chrome.

| Check | Result |
|-------|--------|
| `npm run typecheck` | Pass |
| `npm run lint` | Pass, no warnings |
| `npm test` | 42 of 42 pass |
| `npm run build` | Pass, all routes static |
| 24 pages at 375 and 1280 px (72 renders, French everywhere, English on half) | No horizontal overflow, console error or hydration error; one `h1` each; correct `lang` |
| Fighter search, filters, shared links, empty state | Pass |
| Forms: errors, focus, prepared message, record prefill | Pass |
| Motion: headings reveal and none stay hidden, steps advance, pause and hold, nothing drawn off screen, reduced motion | Pass |
| News and community: drawings, travel to article, circle, steps, form preview, phone width, reduced motion | Pass |
| Fighters: dots follow filters, rows slide, name transition, next and back, ctrl-click, reduced motion | Pass |
| Torch, drum (mouse, keyboard, sound off), arena light, home journey | Pass |
| Counter exercise: early, on time, late; mouse and keyboard | Pass |
| Language switch and persistence; mobile menu with Escape | Pass |
| `/gallery` redirect, 404, sitemap, robots, social image | Pass |

First-load JavaScript: 103 kB shared, 153 kB on the home page, 133 kB on the Game page. LCP and INP have not been measured; they need a deployment.

## Security

`npm audit` first reported 16 advisories, two of them critical, including remote code execution in Next.js 15.5.6. Next.js is now 15.5.31 and its nested PostCSS is overridden to a patched release. Moderate advisories remain in development tools (glob, minimatch and typescript-eslint) and do not ship with the site.

## Not tested

Malagasy layouts, screen readers, real phones (including how smooth the animation is on slow ones), Safari and Firefox, and the Unity code.
