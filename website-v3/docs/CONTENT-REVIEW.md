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

## Fighter register

`content/register.ts` needs the founder's approval (`fighterRegister`) and, ideally, contact with each person before production.

- Active means a documented bout in the last twelve months. The page works this out from the date, so people move out of that group on their own.
- 26 of the 31 rows in the Design Bible are listed, plus 11 people found while checking sources.
- Five rows are held back: one athlete entered in a youth category in June 2026; one person listed twice, once by nickname, described as a cadet world champion in December 2024; one whose spelling and category could not be confirmed; one whose only source could not be opened.
- The cited article was read for every entry except one, the Midi Madagasikara report on ANZA Pro Night 4, which was only seen through search results.
- The April 2026 win in the Design Bible was publicly disputed by the opponent, so the register lists the bout without a winner.
- Ages are not published. For single-name entries, identity and adulthood still need confirming with a club.

## Image register

| File | Size | Source | Publication |
|---|---|---|---|
| `coastal-combat.webp` | 826 x 460 | AI-generated for the project, Dec 2026 | Preview only |
| `southern-arena.webp` | 826 x 460 | Same | Preview only |
| `highlands-arena.webp` | 826 x 461 | Same | Preview only |
| `hall-of-legends.webp` | 826 x 461 | Same | Preview only |
| `og.jpg` | 1200 x 630 | Derived from `coastal-combat.webp` by `scripts/og.mjs` | Preview only |

No real person is shown. Alt text lives in `lib/assets.ts`.
