# Logo

**Idea: two fighters, one letter.** They meet fist to fist and make the M. A small gap keeps them apart: it is a bout, not an embrace.

This is a proposal. The founder decides on the spelling and the logo (`brandSpelling` in `content/approvals.json`). No trademark search has been made. It is our own drawing, not a traditional Malagasy symbol, and should not be presented as one.

## Files

Run `node scripts/logo.mjs` to redraw everything. Do not edit the results by hand.

| Use | File |
|---|---|
| On dark | `public/brand/moraingy-on-dark.svg` |
| On light | `public/brand/moraingy-on-light.svg` |
| One colour: stamps, embroidery, engraving | `public/brand/moraingy-one-colour.svg` |
| The two fighters alone | `public/brand/mark-*.svg` |
| Browser tab, phone home screen | `app/icon.svg`, `app/apple-icon.png` |
| Link previews | `public/og.jpg` (`node scripts/og.mjs`) |

On the site, use `<Logo />` and `<Emblem />` from `components/logo.tsx`.

## Rules

- **Colours:** left fighter and letters share the text colour. The right fighter is gold `#D9A94E` on dark, red earth `#A74632` on light. Otherwise use one colour for everything.
- **Space around it:** at least the width of one fighter.
- **Smallest size:** 100 px wide for the full logo. Below that, use the mark. In the browser tab the mark has no ring, because a ring is too fine at 16 px.
- **The ring** belongs to the large emblem only.
- Do not stretch or outline it, add shadows or gradients, close the gap, swap the fighters or add a face.
- Never place it over gameplay or concept art without a solid ground behind it.

## Letters

The other letters are outlines of Sofia Sans Extra Condensed 800, the heading typeface (SIL Open Font License).
