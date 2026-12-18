# TEST REPORT

Evidence for the MORAINGY website transformation. All results are actual outputs, recorded below.

## Environment

- Node v24.22.1, npm 11.19.1, Windows
- Next.js 15.5.6 (App Router), React 18, TypeScript 5.6, Tailwind CSS 3.4, Framer Motion 11
- Test runner: Vitest 2.1.9

## Static checks

| Check | Command | Result |
|---|---|---|
| TypeScript | `npx tsc --noEmit` | ✅ Exit 0, no errors |
| Production build | `npm run build` | ✅ Compiled successfully; lint + type validity passed |
| ESLint (via build) | Next.js lint during build | ✅ Clean |

## Build output (route table, abbreviated)

- 25 routes: 20 static (○), 4 SSG (● fighters/[slug], world/[regionSlug] × 9, news/[slug]), 1 dynamic (ƒ /fighters — URL filters)
- First Load JS: 139–145 kB per route; 102 kB shared.
- All fighters/world/news detail pages prerendered.

## Unit tests — 27/27 passed

```
✓ tests/lib/utils.test.ts (10 tests)
✓ tests/data/content-integrity.test.ts (17 tests)
Test Files  2 passed (2)
     Tests  27 passed (27)
```

Coverage:
- Accent-insensitive normalization/search (Malagasy diacritics), slug generation/validation, date formatting.
- Publication rules: only PUBLISHED records render; only fictional characters today; no character marked AVAILABLE; fictional bios disclose fiction; no research-register names in public data; unique slugs.
- Region/arena/news/roadmap/mode integrity; all arenas labeled CONCEPT; no completed roadmap phases; no available game modes.

## Browser checks (production server, port 3100)

| Check | Result |
|---|---|
| Routes loaded (23) | ✅ All returned correct h1/title |
| Horizontal overflow at 800 px viewport | ✅ None on any route |
| Console errors | ✅ None on any route |
| Missing images | ✅ None |
| Mobile menu (open/close, aria-expanded, 17 links) | ✅ |
| Media lightbox (dialog, focus on close, Escape closes) | ✅ |
| FAQ accordion (aria-expanded toggling, panel) | ✅ |
| Fighter URL filters | ✅ `?q=north&region=extreme-north&generation=CONTEMPORARY` → "Showing 1 of 4… Rivo" |
| `/gallery` → `/media` redirect | ✅ |
| Unknown fighter slug → 404 | ✅ |
| sitemap.xml (32 URLs) | ✅ |
| robots.txt (allow + 4 disallows + sitemap) | ✅ |
| Fonts (Cinzel, Source Sans 3, Bebas Neue) | ✅ `document.fonts.status: "loaded"` |

## Performance (lab, localhost — not representative of production networks)

| Metric | Value |
|---|---|
| DOMContentLoaded | 42 ms |
| Load event | 160 ms |
| Total transfer (home) | 322 KB (15 resources) |
| Hero concept image | 104 KB WebP, 12 ms |

Engineering targets (LCP ≤ 2.5 s p75, INP ≤ 200 ms, CLS ≤ 0.1) are not claimed as achieved — real-world measurement requires deployed traffic.

## Accessibility findings

Implemented and machine-verified: skip link, semantic landmarks, `aria-expanded` menu/accordion, dialog focus management, labeled images (decorative images use `alt=""`), visible focus styles, reduced-motion support (`useReducedMotion` + CSS media query), contrast per DESIGN_SYSTEM.md rules.

Not performed: full WCAG 2.2 AA audit with assistive technology (screen reader), automated contrast scanning of every rendered state, and manual review by accessibility specialists. **Full compliance is not claimed.**

## Security findings

- No secrets in repository (verified: no `.env` committed; `.env.example` uses placeholders).
- No visitor or fighter data sent to external services; no third-party scripts or analytics.
- No client-side exposure of private records; datasets are public-only.
- Security headers configured in `vercel.json`: nosniff, frame-deny, referrer policy, permissions policy.
- External links use `rel="noopener noreferrer"` and `target="_blank"`.
- Inputs: no live inputs yet; when providers are configured, server-side validation and rate limiting are required per CONTENT_ARCHITECTURE.md.

## Limitations

- No E2E test suite (Playwright unavailable in this environment); manual browser checks documented above substitute for this session.
- No visual screenshots reviewed by a human in this session; programmatic layout checks used instead.
- Performance data is lab-only.
