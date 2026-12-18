# Screen-level design contract
Proposed style: dark charcoal, textured sand, muted red and green accent, warm cream type. One hero focus; contrast before decoration. Original typography/layout, no copied commercial fighting-game UI. Existing concept images are generated illustrations, never fake gameplay.

## Home
- Desktop: wordmark + game/roster/arenas/legacy/devlog navigation; language control; one primary action.
- Above fold: “Madagascar. One island. Many fighting stories.” Supporting copy explains game in development, welcomes local and diaspora players. Primary Explore the game; secondary Discover fighter legacy. If real demo exists, replace primary with Try the demo only after evidence.
- Hero image with adjacent readable text and visible “Concept art — not gameplay” caption; no automatic video.
- Next: 3 mechanics as planned/tested/shipped; regional arena preview; short legacy story only when approved; project status and waitlist.
- Mobile: stacked content, menu focus trap/return, no absolute overlay over title, no fake download button. At 360px every control accessible.

## Game
- Status strip linked to verified devlog; feature tabs or anchors Combat / Modes / Progression / Accessibility.
- Mode cards show Planned, Prototyping, Playtest, Available; evidence/date attached if not planned.
- Use game design terms rhythm/counter/honor only as design mechanics, not claims about actual cultural practices.
- Media: video poster, click-to-play, captions/transcript. Fallback still image. CTA may be waitlist, never a nonexistent download.

## Fighters
- Distinct views: playable concepts and approved playable roster. Legacy has dedicated route; people are not automatically combat avatars.
- Search + region + discipline + status + generation; clear all; results counter; no speculative age/identity.
- URL query parameters q, region, discipline, status, page; validated allowlists. Preserve back/forward, locale and filter state. No pagination for a tiny list; server pagination if grows.
- Card: approved name/alias, authorized portrait or neutral silhouette, region only if confirmed, category and playable status. Gameplay stats confined to game characters. 
- Empty state: “No published fighters match these filters.” Clear filters; if database empty, “Roster research is underway.”

## Legacy profile
Header: name, optional consented portrait, historical or contemporary category, source dates and reviewed status. Navigation: story / contribution / sources / related game content. If no authorized visual, display neutral monogram; no AI-generated likeness. Show activity “2026 activity confirmed” only if dated credible evidence and current status review. If disputed, withhold contested claim. Public contact/correction link does not leak subject PII. 
Game character page: fictional or licensed adaptation label, game stats, move design, arena, real-person association only when specifically authorized. Do not link if consent withdrawn.

## Arenas / regional coverage
Country-first list organized by reviewed regional records and not by a claim of invented fighting tradition in every region. Geographic coverage is a research goal; use “region under research” with no guessed fighter count. Offer map/list toggle only with accurate boundaries and accessible list; concept arena images labeled. Diaspora is a community connection, not a region of Madagascar. Never disclose private training locations.

## Development, media, waitlist
Post card date, title, content/status: publication date is real, updates marked. Gallery asset caption, format, concept/gameplay/documentary, provenance. Waitlist asks email, optional language, explicit unchecked opt-in. Separate contact purpose. Form states idle / pending / accepted / validation error / service error / paused. “Check your inbox” only after confirmation is actually queued. No fake social links. 
## Localization
Initial MG/FR/EN proposed; use native-speaker review, source copy IDs, language fallback explicitly indicated, no fabricated dialects. Use CSS logical spacing; allow longer text. Keyboard and screen-reader behavior must stay consistent across locale.
