# Educational Tour Portfolio — Daryl Dawn D. Calunia

Static portfolio website for **ADV103 – Individual Online Portfolio**.
Ready to deploy on **Vercel** (free, no fixed expiration date).

## Design

Original theme: **"Sun & Sea" travel journal** — warm paper background, deep green ink,
terracotta and sun-yellow accents, polaroid-style snapshots with washi tape, and a
handwritten-journal feel. Fonts: Bricolage Grotesque, Instrument Serif, Caveat, Manrope.

## Structure

```
portfolio/
├── index.html        # Sections: Home, About, Resume, Projects, Destinations, Journal, Gallery, Reflection
├── style.css         # "Sun & Sea" theme, responsive layout
├── script.js         # Mobile nav, scroll spy, reveal animations, gallery filters + lightbox
├── favicon.svg
└── images/           # All photos used by the site
```

## Images used

| File | Where it appears |
| --- | --- |
| `images/about-me.jpg` | About Me photo (VITRO Davao group photo) and Home hero collage |
| `images/dest-vitro.jpg` | Home hero collage, Destination 01 – VITRO Davao, Gallery (PLDT/VITRO photo 1) |
| `images/dest-jairosoft.jpg` | Home hero collage, Destination 02 – Jairosoft JIT, Gallery (Jairosoft photo) |
| `images/gallery-bus-2.jpg` | Destination 03 – Tour Bus Experience, Gallery (Bus photo 1) |
| `images/dest-bus.jpg` | Gallery (Bus photo 2) |
| `images/journal-vitro.jpg` | Journal 01 – handwritten notes (PLDT VITRO) |
| `images/journal-jairosoft.jpg` | Journal 01 – handwritten notes (Jairosoft) |
| `images/certificate.jpg` | Journal 02 – Certificate of Completion |
| `images/gallery-buffet-1.jpg`, `gallery-buffet-2.jpg` | Gallery (Buffet 101) |
| `images/gallery-vitro.jpg` | Gallery (PLDT/VITRO photo 2) |
| `images/project-1.jpg` … `project-5.jpg` | Projects – Popsicle Stick Automatic Gate (collage, thumbnails, lightbox) |

## Adding more gallery photos

1. Put the new photo inside `images/`.
2. Open `index.html`, find `<div class="photo-grid" id="photoGrid">`, and copy one
   `<figure class="photo-item" data-cat="..." data-caption="...">` block.
   Categories: `buffet`, `jairosoft`, `vitro`, `bus`.
3. Update the matching count inside the filter buttons (`All`, `Buffet 101`, etc.).

## Preview locally

Just open `index.html` in a browser, or run a small server from this folder:

```
npx serve .
```

## Deploy to Vercel (no expiration)

1. Create a free account at https://vercel.com (sign in with GitHub / email).
2. Install the CLI: `npm i -g vercel` (or use the Vercel dashboard).
3. From this `portfolio` folder run: `vercel`
   — accept the defaults (framework: Other, no build command, output directory `.`).
4. Run `vercel --prod` to publish the production link.

Or drag-and-drop this folder at https://vercel.com/new (or use `vercel deploy --prod`).
The live URL will look like `https://<project-name>.vercel.app`.

## Optional tweaks

- Reflection text can be personalized further if desired.
