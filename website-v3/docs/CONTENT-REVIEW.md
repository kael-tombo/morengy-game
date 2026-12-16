# Content review

The founder approved the English copy and the spelling on 16 December 2026. Everything else is open. Each key in `content/approvals.json` must be approved before a production build works.

| Item | Where | Reviewer needed | Key |
|---|---|---|---|
| English copy | `content/copy/en.ts`, `content/*.ts` | Founder | `englishCopy` |
| French copy | `content/copy/fr.ts`, `content/*.ts` | Native reviewer | `frenchCopy` |
| Malagasy copy | Does not exist | Native writer and second reader | Not a blocker; add `mg` to `lib/i18n.ts` when ready |
| Arena moods, sounds and design ideas | `content/arenas.ts` | Someone from each region | `culturalReview` |
| Paragraph on the practice, based on two cited sources | `legacy.practice` in both copy files | Practitioner or historian | `culturalReview` |
| Clothing, places and objects in the four images | `public/art` | Practitioner | `culturalReview` |
| Rights to publish the AI-generated art | `lib/assets.ts` | Founder | `conceptArtRights` |
| Spelling and wordmark | `components/ui.tsx` | Founder | `brandSpelling` |
| Privacy notice, provider and retention period | `privacy` in both copy files | Founder, ideally with legal advice | `privacyNotice` |

## Image register

| File | Size | Source | Publication |
|---|---|---|---|
| `coastal-combat.webp` | 826 x 460 | AI-generated for the project, Dec 2026 | Preview only |
| `southern-arena.webp` | 826 x 460 | Same | Preview only |
| `highlands-arena.webp` | 826 x 461 | Same | Preview only |
| `hall-of-legends.webp` | 826 x 461 | Same | Preview only |
| `og.jpg` | 1200 x 630 | Derived from `coastal-combat.webp` by `scripts/og.mjs` | Preview only |

No real person is shown. Alt text lives in `lib/assets.ts`.
