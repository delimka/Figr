# FIGR

Website for FIGR OÜ, an Estonian company that designs, builds and installs lifting equipment: jib cranes, gantry cranes, overhead cranes and lifting beams. They also do welding and steel fabrication, installation and crane inspections.

Live: https://figr-delima.web.app

![Home page](docs/screenshots/home.jpg)

The site is in four languages: Estonian (the default), Finnish, English and Russian. It has a page for each product and service, a photo gallery from real projects and a contact form for quote requests. The welding scene at the top of the home page is drawn on a canvas, so no video is involved.

| Products | Gallery |
| --- | --- |
| ![Products](docs/screenshots/products.jpg) | ![Gallery](docs/screenshots/gallery.jpg) |

<img src="docs/screenshots/mobile.jpg" alt="Home page on a phone" width="300">

## Stack

React 19, TypeScript, Vite, Tailwind CSS 4 and shadcn/ui (Radix). Routing is React Router. Every page is prerendered to static HTML at build time, so the site loads fast and search engines see the full text. Hosting is Firebase.

## Running it locally

You need Node.js 22.12 or newer.

```bash
git clone https://github.com/delimka/Figr.git
cd Figr
npm install
npm run dev
```

Then open http://localhost:5173. If that port is busy, Vite picks the next free one and prints the address in the terminal.

Other commands:

```bash
npm run build      # type check, build and prerender everything into dist/
npm run preview    # serve the built site locally
npm test           # content checks: translations, photo captions, contacts
npm run lint
```

## Settings

Copy `.env.example` to `.env` if you need either of these. Both are optional.

- `VITE_SITE_URL`: the production address, used for canonical and language links. Leave it out locally.
- `VITE_INQUIRY_ENDPOINT`: where the contact form sends requests. Without it the form opens the visitor's mail app with the message filled in.

## Where things are

- `src/routes`: one file per page
- `src/components/sections`: page blocks, the gallery, the lightbox and the welding scene (`welding-engine.ts`)
- `src/components/layout`: header, footer, language switcher
- `src/locales`: all texts, one file per language
- `src/lib`: products, services, photos, routes and company contacts
- `scripts/prerender.mjs`: turns the built app into static pages, plus `sitemap.xml` and `robots.txt`

To change a text, edit it in all four files in `src/locales`. `npm test` will tell you if a language is missing something.

## Deploying

```bash
npm run build
firebase deploy --only hosting
```

You need the Firebase CLI and access to the `figr-delima` project. Redirects from the old site's addresses and the security headers are set in `firebase.json`.

## Contact

delimka, [delima021@gmail.com](mailto:delima021@gmail.com)
