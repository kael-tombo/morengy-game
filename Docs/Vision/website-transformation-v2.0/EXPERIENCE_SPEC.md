# Experience and visual specification
## Journey
Visitor arrives -> understands game and in-development status -> chooses combat or heritage -> searches fighters or regions -> explores details and provenance -> chooses contribution or valid signup. Never require signup to discover heritage.
![Visitor journey](diagrams/journey.svg)

## Route acceptance matrix
| Route | Primary user task | Required states / evidence |
|---|---|---|
| / | Understand project, choose game/heritage | Genuine status; concept labels; mobile navigation |
| /game | Understand intended modes and actual development | Separate playable/prototype/planned; no fake demo |
| /fighters | Find approved records | Search, URL filters, no results, reset, keyboard, unknown origin |
| /fighters/[slug] | Learn biography and character availability | Sources, corrected dates, published only, 404 for unpublished |
| /world | Discover entire island | Geographic dataset with license, accessible region list; no false pins |
| /world/[regionSlug] | Explore region, arenas, fighters | Verified vs planned labels; region gaps |
| /legends | Browse generations and memorials | Free; no login; sources; non-identifying placeholder |
| /heritage | Understand traditions | Claim-level sources, testimony vs evidence vs fiction |
| /diaspora | Reconnect with family heritage | Locale support, stories only approved, nominate |
| /roadmap | Understand development trajectory | Proposed 2027–2035, evidence for completed milestones |
| /media and /gallery | Discover media | Label concept vs gameplay; lightbox keyboard; legacy route |
| /news and /news/[slug] | Follow real developments | Dates, authors, sources, archives; no fabricated posts |
| /community | Contribute to game | Roles, review expectations, clear data handling |
| /community/submit-fighter | Nominate or correct record | Validation, consent, no auto-publish, real success only |
| /contact | Contact team | Verified contact or honest unavailable state |
| /about, FAQ, credits, privacy | Understand project and governance | Clear scope, source/asset attribution, actual practices |

## Home composition
Top compact nav; cinematic full-width original hero with generous negative space, title and two CTAs; editorial mission paragraph and image; approved fighter collection with accessible headings; geographic exploration with list fallback; combat showcase with status and media captions; Hall of Legends feature; diaspora story; roadmap teaser; community call. Footer navigation, language, credits, rights/contact. Desktop 12-column, mobile one-column. Don't force a twelve-section scroll if content is sparse.
Typography: distinctive display face plus legible body; headlines 48–72 desktop, 34–44 mobile as starting sizes; 16–18 body; line height 1.5–1.65. Test French strings, Malagasy diacritics and long names. Avoid uppercase long biographies. Spacing scale 4/8/12/16/24/32/48/64/96.
Colors see prompt; contrast test, especially gold text on ivory. Buttons primary gold/dark text; secondary outline; visible keyboard focus. Restrained transition 150–300 ms, avoid infinite particles. Hero image 16:9 responsive, mobile crop tested; no text baked into image. 
![Coastal concept](assets/coastal-combat.webp)
![Southern concept](assets/southern-arena.webp)
![Highlands concept](assets/highlands-arena.webp)
![Hall of Legends concept](assets/hall-of-legends.webp)
These original generated scenes are fictional concepts, not cultural evidence. Never name the people depicted as real fighters.

## Fighter UX
Card includes approved name, discipline, region if verified, generation, published heritage availability. A portrait is optional. Filter labels distinguish historic from active evidence and playable. If no approved records yet, show honest editorial explanation and invite nominations, not fabricated cards. Profile sections identity, short biography, timeline and source citations, cultural contribution, correction. If a licensed and implemented character exists, separate gameplay tab with game stats clearly fictional/balanced. Do not use biography as marketing endorsement.
## World and Hall
Use narrative regions (north, northeast, northwest, west, east, highlands, southwest, extreme south, southeast) as browsing groups; check official region data locally for actual administrative labels. Arena inspirations: Antsiranana, Nosy Be, Ambanja, Sambava, Mahajanga, Morondava, Toliara, Androy, Taolagnaro, Toamasina, Manakara, Fianarantsoa, Antananarivo. Do not claim venue authenticity. Hall offers date/era and region browsing, free accessible text, audio transcript, photographs with licenses. Mark unknown and disputes; no AI reconstruction labeled actual archive.
## Accessibility and low-bandwidth
Use semantic nav/main/footer, skip links, landmarks, focus trap and return focus in dialogs, accessible filter controls, empty states, touch targets and reduced motion. Use low-bandwidth image sizing, poster instead of autoplay; avoid reliance on hover. Test screen widths and 200% zoom. No essential information only conveyed by color.
