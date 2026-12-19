# Decisions

All are reversible and were made under the v3 brief. "Founder" marks the ones that need a yes or no.

| # | Decision | Why | Founder |
|---|---|---|---|
| 1 | New app in `website-v3/`, old `website/` unchanged | Clean candidate, one-setting rollback | |
| 2 | English at `/`, French at `/fr` | Old addresses keep working | Yes: French or Malagasy could be the default |
| 3 | Malagasy is listed as awaiting review and has no pages | The brief forbids unreviewed Malagasy copy | Yes: name a reviewer |
| 4 | Headline: "Madagascar. Every fight tells a story." | Proposed in the brief | Yes |
| 5 | Roster is the four presets in the Unity project, with working titles | They are the only characters that exist | Yes: names and the missing southern and eastern fighters |
| 6 | Draft fighter numbers are shown as untested drafts, read from the Unity presets (reversed on 19 December 2026 at the founder's request) | A test fails if the site and a preset disagree. Mahajanga Veteran's preset has no technique value, so the site says "not set" | |
| 7 | No full legacy story is published | No record has evidence, permission and review | Yes: start with one person |
| 8 | Devlog entries describe dated commits | Nothing else is verifiable | Yes: read before release |
| 9 | Forms hidden until a store exists; contact points to public GitHub issues | Never lose or fake a message | Yes: choose a provider |
| 10 | No map, trailer, social links, countdown or structured data for the game | No verified facts behind them | |
| 11 | Founder and studio names are left out of About | Not supplied as approved public copy | Yes |
| 12 | Next 16, React 19, no Tailwind or animation library | A new app should start on current versions; the design is small enough for plain CSS | |
| 13 | The register lists 37 real fighters as one sourced fact each, at the founder's request on 16 December 2026 | The brief kept research names private; the founder chose to show them. No portrait, biography, ranking or game role | Yes: approve `fighterRegister` before production |
| 14 | Production is refused while the register is in the site and no private contact form is open | People named there need a way to ask for a correction or removal that is not a public GitHub issue | |
| 15 | Height, weight, reach and stance of the four invented fighters were proposed for the website | The founder asked for physical attributes and the game code has none | Yes: confirm or correct them in `content/fighters.ts` |
| 16 | Real fighters show a weight only if a cited source prints one: 6 of 37 today | The brief forbids invented facts about athletes | |
| 17 | The site plays three original rhythms, made live by the browser, and uses no recording of Fandrama or any other artist | Recordings need a licence. Our search found no song called "Fandarama", only the salegy act Fandrama, so we took that as the reference | Yes: confirm the reference, and commission or license real music |
| 18 | Sound never starts by itself and can be stopped from any page | Accessibility, and respect for visitors | |
| 19 | New logo: two fighters meet fist to fist and make the M | The old ring around two bars looked like a pause button and blurred when small | Approved. Still needed: a trademark check before public use |
| 20 | "MG" is left out of the wide header until Malagasy can be opened. The footer and the small-screen menu still announce it | A crossed-out item in the header looked like an error | |
| 21 | Story contributions accept Facebook and YouTube links or a description, never files | The founder's Facebook-first plan asks for leads, with rights settled separately | Yes: choose the form provider so it can open |
| 22 | The email is optional for a contribution | Someone may want to help without being contacted | |
| 23 | The practice ring is called a browser sketch and "not gameplay" wherever it appears | It uses the numbers of the Unity code, but its distances, pushes and opponent were made for the site | |
| 24 | Fighters and rhythms made by visitors live only in the part of the link after the # | Nothing is stored or sent to the server, and a link carries numbers only, never text typed by someone else | |
| 25 | The text of the three "make and try" pages was written after the English copy was approved | `englishCopy` still says approved, but nobody has approved these words yet | Yes: read `ring`, `maker`, `rhythmMaker` and `share` in `content/copy/en.ts` |

## Approval record

When a value in `content/approvals.json` changes to `approved`, add a line: date, person, what was approved.

- 16 December 2026, founder: the spelling MORAINGY, the headline and the English copy (`brandSpelling`, `englishCopy`). Given as "proceed for all" in reply to the handoff questions.
- 19 December 2026, founder: the new logo (decision 19). Given as "proceed" in reply to the request to approve and upload it. No trademark search has been made.

Still open because they need a fact or a named person: art rights, French, cultural and privacy review, domain, form provider, final fighter names.
