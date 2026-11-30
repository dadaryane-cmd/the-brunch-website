# The Brunch — Cafe & Kitchen

Website for The Brunch Cafe & Kitchen, Yerevan. Creative direction: *Beyond the menu*, an experimental-minimal editorial site built around one day at The Brunch.

## Stack

- Next.js 16 (App Router, Cache Components, static prerendering), TypeScript
- Tailwind CSS v4 (design tokens in `src/app/globals.css`)
- Motion (`motion/react`), Lucide icons
- Fonts via Fontsource: Manrope + Noto Sans Armenian (**stand-ins**), Instrument Serif (numerals and Latin accents only)

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Set `NEXT_PUBLIC_SITE_URL` to the production domain for canonical and hreflang URLs.

## Hosting (GitHub Pages)

`.github/workflows/deploy-pages.yml` builds a static export (`STATIC_EXPORT=1`, served under `/the-brunch-website`) and deploys it to GitHub Pages on every push to `main` or the working branch. Run `npm run build:pages` to produce the same `out/` folder locally.

## Images

Photos live in `src/assets/photos/` and are imported in `src/content/site.ts`. Before every build, `scripts/build-images.mjs` renders each one as WebP at the widths in `image.config.mjs` (96 to 3200 px, never upscaled) into `public/img/`. On the static build, `src/lib/image-loader.ts` points each `srcset` at those files, so phones download small files and large or retina screens get full resolution. Use original high-resolution files (at least 3000 px on the long side), not Instagram exports. The script warns about any photo narrower than 2560 px.

## Time of day

The site opens in the tone that matches the time in Yerevan (`src/lib/daypart.ts`): morning (06:00), noon (11:00), afternoon (16:00), evening (19:00) and night (23:00). An inline script in `<head>` sets `<html data-daypart>` before the first paint. The hero and the statement follow it, and the hero switches to its evening photo from 19:00 to 06:00 (`scenes.heroEvening` in `src/content/site.ts`). Add `?daypart=evening` (or `morning`, `noon`, `afternoon`, `night`) to any URL to preview a part of the day.

Each branch can show "Open now, until 22:00". This is built but stays hidden until `hoursVerified` is set to `true` for that branch in `src/content/site.ts`.

## Languages

Every language has a prefix: `/en/` (default), `/hy/` and `/ru/`. The root page `/` sends visitors to Armenian or Russian when their browser prefers it, and to English otherwise. Copy lives in `src/content/dictionaries/*.ts`; `en.ts` defines the shape the other languages must match.

## Content

There is no CMS. Everything is in typed files:

- `src/content/site.ts`: photos, branches (address, hours, map query), gallery, menu preview, social links
- `src/content/dictionaries/`: UI and homepage copy per language

Items marked **PLACEHOLDER** or `needsVerification: true` must be confirmed or replaced before launch.

## Visual system

| Element | Where |
| --- | --- |
| The 7.5° line (angle of the logo's rule) | `components/brand/BrandLine.tsx` |
| Arch window (from the interior's arched panels) | `components/sections/Hero.tsx` |
| Daylight tones: morning → noon → afternoon → evening → night | `components/motion/ToneSection.tsx` + `[data-tone]` in `globals.css` |
| Logo (trace of the supplied artwork, two masked layers) | `public/brand/`, `components/brand/Logo.tsx` |

All motion is driven by native scroll (no scroll-jacking) and honours `prefers-reduced-motion`.

## Fonts: swapping in the licensed family

The brand family (Latin + Cyrillic + Armenian, e.g. Fedra Sans from Typotheque) needs a purchased web licence. When the licensed WOFF2 files arrive, put them in `src/fonts/` and declare them with `next/font/local`. Then replace the first name in `--font-sans` (`globals.css`) and remove the Fontsource Manrope and Noto imports from `src/app/[lang]/layout.tsx`.
