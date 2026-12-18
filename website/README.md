# MORAINGY — Official Website

The official website of **MORAINGY — The Living Legends of Madagascar**, a Malagasy fighting game dedicated to preserving, celebrating and transmitting Madagascar's martial heritage.

> Every Fighter. Every Region. Every Generation.

## Status

**The game is in development.** This website shows honest statuses, labeled concept art and verified-only content. No gameplay footage, no fake downloads, no fabricated claims.

## Tech stack

- Next.js 15 (App Router), TypeScript, Tailwind CSS 3, Framer Motion, Lucide React
- Static typed content datasets behind repository helpers (CMS-ready)
- Vitest for content integrity and utility tests

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck  # TypeScript
npm test           # vitest suite
```

## Routes

Primary: `/` `/game` `/fighters` `/fighters/[slug]` `/world` `/world/[regionSlug]` `/legends` `/media` `/news` `/news/[slug]` `/roadmap`
Secondary: `/about` `/heritage` `/diaspora` `/community` `/community/submit-fighter` `/waitlist` `/faq` `/contact` `/credits` `/legal` `/privacy`
Legacy redirect: `/gallery` → `/media`

## Documentation

Project memory lives in [`docs/`](./docs): project context, founder decisions, audit, master plan, design system, information architecture, content architecture, implementation backlog, worklog, decision log, source register, asset manifest, cultural governance, fighter verification, test report, release checklist and known limitations.

## Content governance

- Real fighters appear only after identity verification, sourced biography and family/rights clearance. Today the public roster contains **only clearly labeled fictional concept characters**.
- Every media asset carries a visible type label (concept art, gameplay, historical, etc.).
- Basic Hall of Legends biographies and memorials are always free.
- Contact, waitlist and nomination forms show honest unavailable states until real backends are configured.

## Brand configuration

All brand strings are centralized in `lib/brand.ts`. The provisional public spelling is **MORAINGY**; the legacy spelling MORENGY remains in repository names and package identifiers until the founder decides.
