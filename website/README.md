# MORAINGY website

The public website of MORAINGY (repository name: MORENGY), a fighting game in development about Madagascar's martial heritage. It covers the whole island, in English and French, with an unreviewed Malagasy interface.

Read `docs/PROJECT_CONTEXT.md` before changing content. The rule that matters most: **nothing about a real person or tradition is published without a source.**

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | Purpose |
|---------|---------|
| `npm run typecheck` | TypeScript |
| `npm run lint` | ESLint |
| `npm test` | Unit tests for search, forms and content rules |
| `npm run build` | Production build (downloads fonts, so it needs a network) |

## Configuration

Copy `.env.example` to `.env.local`.

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | Address used in canonical links, the sitemap and social cards |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Project mailbox. While empty, forms hand off to the public GitHub tracker |

## Where things are

| Path | Contents |
|------|----------|
| `app/` | Routes and metadata |
| `components/pages/` | The view for each route |
| `data/` | Fighters, regions, sources, heritage, roadmap, journal |
| `domain/` | Search, validation and form logic, without UI |
| `locales/` | Interface text in `en`, `fr` and `mg` |
| `lib/brand.ts` | Name, slogans and links |
| `docs/` | Decisions, sources, backlog and worklog |

## Add a fighter

1. Add the source to `data/sources.ts` and `docs/SOURCE_REGISTER.md`.
2. Add the record to `data/fighters.ts`, with evidence that cites the source.
3. If the fighter has a `regionId`, add the slug to that region in `data/regions.ts`.
4. Run `npm test`. It fails on missing sources, broken links between records, and missing French.
