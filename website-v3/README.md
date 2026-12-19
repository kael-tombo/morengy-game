# MORAINGY website, v3 candidate

A new official website for the game, built beside the old one. `website/` is unchanged and still the deployed source. This candidate is a private preview: not indexed, not deployed.

## Run it

```bash
cd website-v3
npm ci
npm run dev        # http://localhost:3000
```

## Check it

```bash
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium   # first time only
npm run e2e                       # starts two local servers itself
npm run release:check             # lists what still blocks production
```

With a build running on port 3200, `node scripts/evidence.mjs` refreshes the screenshots and load figures, and `node scripts/og.mjs` the share image. `node scripts/sound-check.mjs out` measures the rhythms and saves them as .wav files in `out`.

## Change it

| To change | Edit |
|---|---|
| Page text | `content/copy/en.ts` and `content/copy/fr.ts` |
| Modes, controls, platform status | `content/game.ts` |
| Fighters, arenas, devlog | `content/fighters.ts`, `content/arenas.ts`, `content/devlog.ts` |
| Real fighters in the register | `content/register.ts`, after reading `docs/CONTENT-REVIEW.md` |
| Images | `public/art` and `lib/assets.ts` |
| Colours and type sizes | `app/tokens.css` |
| Sign-offs | `content/approvals.json` |

Environment names are in [.env.example](.env.example).

## Documents

- [Context](docs/CONTEXT.md): what was read, checked and contradictory
- [Architecture](docs/ARCHITECTURE.md): site map, publication gate, forms
- [Design](docs/DESIGN.md): the ring, grounds, type
- [Decisions](docs/DECISIONS.md): choices and what needs the founder
- [Content review](docs/CONTENT-REVIEW.md): copy and image sign-off
- [Test report](docs/TEST-REPORT.md): commands, results, limits
- [Release checklist](docs/RELEASE-CHECKLIST.md): launch, switch and rollback
- [Worklog](docs/WORKLOG.md)
