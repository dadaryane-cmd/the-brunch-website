# The Brunch Cafe & Kitchen

Website for The Brunch Cafe & Kitchen, Yerevan. Creative direction: *Beyond the menu*, an experimental-minimal editorial site built around one day at The Brunch.

## Stack

- Next.js 16 (App Router, static export), TypeScript
- Tailwind CSS v4 (design tokens in `src/app/globals.css`)
- Motion (`motion/react`) and CSS scroll-driven animations
- Fonts via Fontsource: Manrope + Noto Sans Armenian, free families used until a licensed Latin, Cyrillic and Armenian family is chosen

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Set `NEXT_PUBLIC_SITE_URL` to the production domain for canonical and hreflang URLs.

## Proposal mode

By default the site builds as a proposal: every page has `noindex`, `robots.txt` disallows everything, the sitemap is empty, and the footer says "Website proposal prepared for The Brunch Cafe & Kitchen. Not the official website." Build with `NEXT_PUBLIC_PROPOSAL=off` for the launched site (`src/lib/proposal.ts`).

## Hosting (GitHub Pages)

`.github/workflows/deploy-pages.yml` builds a static export (`STATIC_EXPORT=1`, served under `/the-brunch-website`) and deploys it to GitHub Pages on every push to `main` or the working branch. Run `npm run build:pages` to produce the same `out/` folder locally.

## Images

Photos live in `src/assets/photos/` and are imported in `src/content/site.ts`. Before every build, `scripts/build-images.mjs` renders each one as WebP at the widths in `image.config.mjs` (96 to 3200 px, never upscaled) into `public/img/`. On the static build, `src/lib/image-loader.ts` points each `srcset` at those files, so phones download small files and large or retina screens get full resolution. Use original high-resolution files (at least 3000 px on the long side), not Instagram exports. The script warns about any photo narrower than 2560 px.

## Link previews, icons and search

- Share images: `public/og/<page>-<lang>.jpg` (1200x630), rendered by `scripts/build-og.mjs` (run manually with Playwright when titles or photos change) and set per page via `socialFor()` in `src/lib/seo.ts`.
- Icons: `src/app/favicon.ico`, `icon.png`, `apple-icon.png` (the logo on its green square).
- `src/app/sitemap.ts` and `robots.ts` are built as static files; `global-not-found.tsx` is the 404 page.
- Structured data: Restaurant with branches (homepage), Restaurant per branch (Locations), Menu (Menu page, only once `menuIsPreview` is false). Opening hours are left out until confirmed.

## Languages

Every language has a prefix: `/en/` (default), `/hy/` and `/ru/`. The root page `/` sends visitors to Armenian or Russian when their browser prefers it, and to English otherwise. Copy lives in `src/content/dictionaries/*.ts`; `en.ts` defines the shape the other languages must match.

## Content

There is no CMS. Everything is in typed files:

- `src/content/site.ts`: photos, branches (address, phone, hours, map query), gallery, homepage menu list, social and delivery links
- `src/content/dictionaries/`: UI and homepage copy per language
- `src/content/menu.ts`: the full menu (categories, dishes, prices in AMD, tags, photos). Currently a sample built from the photos; set `menuIsPreview` to `false` once the real menu is in.

To confirm with the restaurant before launch:

- Opening hours per branch: set `hours` and `hoursVerified: true` in `site.ts`. Until then the site shows "Opening hours to be confirmed".
- The real menu with prices, the About story, which photos to use, permission to quote the Google reviews, and which branches deliver through Glovo.

## Visual system

| Element | Where |
| --- | --- |
| The 7.5° line (angle of the logo's rule) | `components/brand/BrandLine.tsx` |
| Grid B, arch module: 5 columns from 64rem, 2 below (`grid-b`) | `globals.css`, used by every section |
| Grid C, 7.5° staircase: photos rise along the brand line | `components/sections/Gallery.tsx` |
| Grid D, menu card: category · dish · photo (`grid-d`) | `components/sections/MenuIndex.tsx`, and the Menu page later |
| Arch window (from the interior's arched panels) | `components/sections/Hero.tsx` |
| Daylight tones: morning, afternoon, evening, night | `components/motion/ToneSection.tsx` + `[data-tone]` in `globals.css` |
| Logo (vector trace of the restaurant's logo, two masked layers) | `public/brand/`, `components/brand/Logo.tsx` |

All motion is driven by native scroll (no scroll-jacking) and honours `prefers-reduced-motion`.

## Fonts: swapping in the licensed family

The brand family (Latin + Cyrillic + Armenian, e.g. Fedra Sans from Typotheque) needs a purchased web licence. When the licensed WOFF2 files arrive, put them in `src/fonts/` and declare them with `next/font/local`. Then replace the first name in `--font-sans` (`globals.css`) and remove the Fontsource Manrope and Noto imports from `src/app/[lang]/layout.tsx`.
