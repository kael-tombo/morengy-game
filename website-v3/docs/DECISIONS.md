# Decisions

All are reversible and were made under the v3 brief. "Founder" marks the ones that need a yes or no.

| # | Decision | Why | Founder |
|---|---|---|---|
| 1 | New app in `website-v3/`, old `website/` unchanged | Clean candidate, one-setting rollback | |
| 2 | English at `/`, French at `/fr` | Old addresses keep working | Yes: French or Malagasy could be the default |
| 3 | Malagasy is listed as awaiting review and has no pages | The brief forbids unreviewed Malagasy copy | Yes: name a reviewer |
| 4 | Headline: "Madagascar. Every fight tells a story." | Proposed in the brief | Yes |
| 5 | Roster is the four presets in the Unity project, with working titles | They are the only characters that exist | Yes: names and the missing southern and eastern fighters |
| 6 | Draft fighter numbers are not shown | Nothing has been balanced in play | |
| 7 | No full legacy story is published | No record has evidence, permission and review | Yes: start with one person |
| 8 | Devlog entries describe dated commits | Nothing else is verifiable | Yes: read before release |
| 9 | Forms hidden until a store exists; contact points to public GitHub issues | Never lose or fake a message | Yes: choose a provider |
| 10 | No map, trailer, social links, countdown or structured data for the game | No verified facts behind them | |
| 11 | Founder and studio names are left out of About | Not supplied as approved public copy | Yes |
| 12 | Next 16, React 19, no Tailwind or animation library | A new app should start on current versions; the design is small enough for plain CSS | |
| 13 | The register lists 37 real fighters as one sourced fact each, at the founder's request on 16 December 2026 | The brief kept research names private; the founder chose to show them. No portrait, biography, ranking or game role | Yes: approve `fighterRegister` before production |
| 14 | Production is refused while the register is in the site and no private contact form is open | People named there need a way to ask for a correction or removal that is not a public GitHub issue | |

## Approval record

When a value in `content/approvals.json` changes to `approved`, add a line: date, person, what was approved.

- 16 December 2026, founder: the spelling MORAINGY, the headline and the English copy (`brandSpelling`, `englishCopy`). Given as "proceed for all" in reply to the handoff questions.

Still open because they need a fact or a named person: art rights, French, cultural and privacy review, domain, form provider, final fighter names.
