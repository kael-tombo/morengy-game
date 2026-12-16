# Design system

## Idea: the ring in the dust

All the concept art shares one thing: a white ring drawn on the ground. The site takes that line out of the picture.

- In the hero, the painted ring continues past the edge of the image and around the status text.
- Combat is a ring with two fighters whose distance changes with each phase.
- Each fighter is a set of footprints in a ring. Character art does not exist, so nothing pretends to be a portrait.
- The status marker is a ring that fills as work becomes real.
- The O of the proposed wordmark is the ring with two fighters in it.

This is a graphic idea taken from our own art. It is not presented as a cultural fact.

## Grounds

Sections change ground instead of using cards. Each ground redefines the same roles (`--bg`, `--fg`, `--muted`, `--line`, `--accent`) in `app/tokens.css`.

| Ground | Use |
|---|---|
| Obsidian `#141A17` | Default |
| Deep `#0D110F` | Arenas, footer |
| Red earth `#9C3F2C` | Combat. Slightly darker than the brand `#A74632` so text stays readable |
| Ivory `#E9DFCA` | Legacy, the one place with real people |
| Forest `#28583F` | Invitations and unavailable states. Darker than `#2F674D` for contrast |

Gold is kept for small marks and links.

## Type

Sofia Sans Extra Condensed 800 for headings, Alegreya Sans for text. Both are self-hosted, carry the accents Malagasy and French need, and are under the SIL Open Font License. Body text is 18 to 20 px.

## Images

The art is 826 px wide, so the hero is a split composition instead of a full-screen background. That keeps it sharp on ordinary screens. Larger originals would allow a bigger picture. Every image carries "Concept art — not gameplay".

## Arenas

The list is placed by real latitude. There is no map, because no reviewed map data is available and the brief rules out an invented one.

## Motion

The hero ring draws once and the two fighters slide when a phase is chosen. Nothing is hidden before an animation, and reduced motion removes all of it.
