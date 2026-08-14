# Image assets

These files are referenced by `src/config.ts` and the components, always through
`assetUrl()`. **None of them is committed yet** — drop the real files in here
using exactly these names.

Until a file exists, `SmartImage` and `PhotoBackdrop` fall back to generated
CSS art (`PlaceholderArt`), so no panel is ever blank and nothing 404s
visibly. The site is fully functional without them; it is just not
photographed.

| File | What it is | Where it appears |
| --- | --- | --- |
| `photo-cover.jpg` | Celebrant portrait, seated, warm interior with window light | Cover backdrop + the circle on the envelope letter + countdown backdrop |
| `photo-spotted.jpg` | Celebrant portrait, warm styled interior | The square photo on the dispatch card |
| `photo-gold.jpg` | Celebrant portrait, gold dress, hotel lobby with chandeliers | The Scoop portrait + RSVP backdrop |
| `photo-closing.jpg` | Close celebrant portrait | Closing circle + Gossip Intro backdrop |
| `bg-nyc-empire.jpg` | Night skyline | The intro title sequence |
| `bg-nyc-midtown.jpg` | Night skyline | The hero |
| `venue-dos-casa.jpg` | The venue | The Scoop, 16:9 |
| `dresscode-women-midnight.png` | Gown reference, midnight blue | Dress code |
| `dresscode-women-emerald.png` | Gown reference, emerald green | Dress code |
| `dresscode-women-burgundy.png` | Gown reference, burgundy | Dress code |
| `dresscode-men-navy.png` | Suit reference, blue | Dress code |

## Before committing photos

- Resize to roughly **1500px on the long edge**, JPEG quality **~0.86**.
  Several originals are multi-megabyte and this page is opened on phones.
- The four `dresscode-*.png` files must be **transparent PNGs with the studio
  background already keyed out**. They are rendered with `object-contain` and
  no frame, border or shadow — a box would simply put the white back.
- Each photo has its own focus point in `src/config.ts`
  (`portraitPhotoFocus`, `spottedPhotoFocus`, …). Check the crops after
  swapping a photo: a square window on a 2:3 source shows only about
  two-thirds of the height, so a wrong focus point crops through a face.
