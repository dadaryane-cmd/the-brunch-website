"use client";

/**
 * next/image loader for the static (GitHub Pages) build.
 *
 * Statically imported photos arrive as e.g.
 *   /the-brunch-website/_next/static/media/salad-rose.0a1b2c3d.webp
 * and are mapped to the variants made by scripts/build-images.mjs:
 *   /the-brunch-website/img/salad-rose-1440.webp
 * Anything that isn't a bundled photo (e.g. SVG) is returned unchanged.
 */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }): string {
  const marker = "/_next/static/media/";
  const at = src.indexOf(marker);
  if (at === -1 || src.endsWith(".svg")) return src;

  const base = src.slice(0, at); // basePath, if any
  const file = src.slice(at + marker.length);
  // "<name>.<hash>.<ext>" -> "<name>"
  const parts = file.split(".");
  const name = parts.length > 2 ? parts.slice(0, -2).join(".") : parts[0];
  return `${base}/img/${name}-${width}.webp`;
}
