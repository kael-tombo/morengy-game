# Design system

## Idea: the ring in the dust

All the concept art shares one thing: a white ring drawn on the ground. The site takes that line out of the picture.

- In the hero, the painted ring continues past the edge of the image and around the status text.
- Combat is a ring with two fighters whose distance changes with each phase.
- Each fighter is a set of footprints in a ring. Character art does not exist, so nothing pretends to be a portrait.
- The status marker is a ring that fills as work becomes real.
- The M of the proposed logo is two fighters meeting fist to fist. See [BRAND.md](BRAND.md).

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

## Bodies

`lib/body.ts` draws a fighter from height, weight, reach and stance. One unit is one centimetre, so any two bodies are to scale. The explorer on `/fighters` moves the same numbers between fighters and poses. The portraits on the home page use the same drawing.

## Frame

The header stays at the top while reading. Each main page ends with a band that leads to the next: Game, Fighters, Arenas, Music, Legacy, Devlog. The footer closes every page with the logo at full width. Contact, Waitlist and the missing-page message show the large emblem; on the last one a fighter has left the ring.

Fighter cards stand on a dark tint of the fighter's own colour.

## Rhythm

A turn of the ring is twelve quick beats, and each circle is one instrument. The notes live in `content/music.ts`, the sounds in `lib/rhythm.ts`, and the single site-wide player in `lib/rhythm-player.ts`. No audio file is downloaded.

Ochre `#C09B55` is a sixth ground, used only for music.

## Motion

Everything is in `app/motion.css`, with no animation library.

- On load: the headline stands up, the hero ring is drawn, and dust is kicked up once and settles.
- On scroll: headings and lists arrive, footprints appear one by one, rings close, pictures ease back, and the line down the island fills. These follow the visitor's scrolling. Browsers without view timelines show the finished page.
- On request: the combat loop plays one turn, fighters change pose, and the rhythm ring lights up.

Nothing decorative loops. Reduced motion removes all of it except the beat lights, which run only while the visitor plays music.
