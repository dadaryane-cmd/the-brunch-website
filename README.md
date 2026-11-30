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

## Languages

`en` (default, no prefix: `/menu`), `hy` (`/hy/menu`) and `ru` (`/ru/menu`). Routing lives in `src/proxy.ts`. `/en/*` redirects to the unprefixed URL. Copy lives in `src/content/dictionaries/*.ts`; `en.ts` defines the shape the other languages must match.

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
