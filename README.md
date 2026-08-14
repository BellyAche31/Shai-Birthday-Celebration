# Shai — Birthday Invitation

A premium, cinematic, mobile-first digital birthday invitation. Static SPA:
Vite + React 18 + TypeScript + Tailwind, deployed to a GitHub Pages subpath.

```bash
npm install
npm run dev      # local dev server
npm run build    # tsc -b && vite build  → dist/
npm run preview  # serve the built site
```

## Before this goes out — placeholders to fill

Everything below is deliberately empty or provisional. The site builds and runs
as-is; these are the values that make it real.

| Where | What |
| --- | --- |
| `src/config.ts` → `roses`, `gossipsAndShots.names`, `giftBearers`, `billBearers` | The four entourage lists. Empty on purpose — no names were invented. |
| `src/config.ts` → `contacts` | Name / display number / `tel:` number (+63, no spaces). |
| `src/config.ts` → `rsvpUrl` | Currently `https://forms.gle/` — point it at the real form. |
| `public/images/` | Every photo. See the README in that folder. |
| `public/audio/background-music.mp3` | The ambient loop. |
| `index.html` → `og:url`, `og:image` | Absolute URLs; update if the repo or user name differs. |

## The age is never written

The celebrant's age does not appear anywhere in this project — not as a
numeral, not spelled out. Every place it would appear renders the literal
string `###`: the headline, the cover script line, the wax seal, the nav logo,
the four entourage titles, the programme rows, the page title and OG tags, the
PDF, the ICS summary, and the route paths themselves.

This is enforced in content and in identifiers: the entourage config keys are
`giftBearers` / `billBearers` and the shared component is `EntourageSection`,
rather than names that spell the age out.

## Routes

Two routes under `HashRouter` (GitHub Pages has no server rewrites, so
`BrowserRouter` would 404 on refresh):

- `#/shais-%23%23%23` — the cover: envelope, wax seal, hold-to-open
- `#/shais-%23%23%23-home` — the full scrolling invitation

The `#` characters are percent-encoded because HashRouter re-parses the
fragment and would otherwise read the second `#` as a nested hash, collapsing
both routes onto `/shais-`. A raw `#/shais-###` URL still works: it is
normalised to the encoded form on boot (`normalizeHashPath` in `src/routes.ts`).

## Subpath hosting

- `vite.config.ts` sets `base: './'` (relative asset URLs).
- Every image and audio reference goes through `src/assetUrl.ts`. Never
  reference a root-absolute asset path — it resolves to the domain root and
  404s.
- The favicon href in `index.html` is `./favicon.svg` for the same reason.
- Fonts: Sacramento and Poiret One are self-hosted in `src/fonts/` and
  declared with relative `url()`, so Vite emits relative CSS URLs. The rest
  come from Google Fonts.

## The compositing rule

A `filter` that outlives its animation pins an element to its own composited
layer, and mobile browsers rasterize those at reduced resolution — permanently
pixelated text and images on a phone. The codebase follows three rules:

- Glows use `text-shadow` / `box-shadow`, never `filter: drop-shadow` or
  `blur`. Soft background shapes use `radial-gradient`, which needs no filter.
- Transitions name their properties (`transition-[opacity,transform]`) rather
  than using `transition-all`, so no filter is ever swept in.
- After a blur-based entrance, a `settled` state **removes the animation
  class** — zeroing the blur or letting a fill mode hold is not enough, since
  `filter: blur(0px)` is still a filter.

Verified by measurement, not by eye: `getComputedStyle(el).filter === 'none'`
on the intro characters, the intro title and the city backdrop after they
settle.

## Deployment

`.github/workflows/deploy.yml` runs on push to `main`: `npm ci`,
`npm run build`, then force-pushes `dist/` to a `gh-pages` branch with
`.nojekyll`. `npm run build` is `tsc -b && vite build`, so a type error fails
the deploy rather than publishing a broken site.

## Fabricated feature: the "just RSVP'd" toast

The bottom-left toast interleaves real gossip headlines with **invented**
"just RSVP'd" notices. Nobody named in them has actually replied. Names that
collide with a real entourage first name are filtered out, so the toast can
never appear to announce a genuine reply. It is marked in comments in all three
files it touches — `src/config.ts` (`rsvpTickerNames`), `src/i18n.ts`
(`rsvpToast`) and `src/components/SpottedToast.tsx` — and can be removed by
deleting those three blocks.

## Image save deterrence

`img { -webkit-touch-callout: none; -webkit-user-drag: none; user-select: none }`
plus `draggable={false}` and an `onContextMenu` guard. This blocks long-press
"Save Image", right-click "Save image as", and drag-out — the easy paths. It is
a deterrent, not protection: it cannot stop a screenshot, View Source, or
opening the file URL directly. Anything the browser renders is already on the
device.

## Language

All copy lives in `src/i18n.ts` as `en` and `tl`, kept structurally identical
by `const tl: Copy`. The toggle is off — `LanguageContext` hard-codes
`const lang: Lang = 'en'`, so `tl` is tree-shaken out of the bundle.
Re-enabling is a one-line change.
