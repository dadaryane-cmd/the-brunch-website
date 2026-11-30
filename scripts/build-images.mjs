// Pre-renders every photo in PHOTO_DIR at each configured width as WebP.
// Output: public/img/<name>-<width>.webp. Runs automatically before `npm run build`.
// A width larger than the original is written at the original size (never upscaled),
// so the loader can always ask for any configured width. Originals should be
// high-resolution JPEG/PNG/TIFF straight from the photographer where possible.
import { copyFile, mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { allWidths, OUT_DIR, PHOTO_DIR, QUALITY } from "../image.config.mjs";

const SOURCE = /\.(jpe?g|png|webp|avif|tiff?)$/i;

async function isFresh(out, srcMtime) {
  try {
    return (await stat(out)).mtimeMs >= srcMtime;
  } catch {
    return false;
  }
}

await mkdir(OUT_DIR, { recursive: true });
const files = (await readdir(PHOTO_DIR)).filter((f) => SOURCE.test(f));
const names = new Set();
let written = 0;

for (const file of files) {
  const name = path.parse(file).name;
  // The image loader rebuilds variant URLs from the bundled filename, so names must
  // survive bundling unchanged: lowercase letters, digits and hyphens only.
  if (!/^[a-z0-9-]+$/.test(name)) {
    throw new Error(`Rename "${file}": photo names may only use a-z, 0-9 and "-" (e.g. "garden-salad.jpg").`);
  }
  if (names.has(name)) throw new Error(`Two photos share the name "${name}". Rename one.`);
  names.add(name);

  const src = path.join(PHOTO_DIR, file);
  const { mtimeMs } = await stat(src);
  const { width: original } = await sharp(src).metadata();

  for (const w of allWidths) {
    const out = path.join(OUT_DIR, `${name}-${w}.webp`);
    if (await isFresh(out, mtimeMs)) continue;
    // At or above the original width, a WebP source is copied untouched
    // (re-encoding already-compressed WebP only loses quality).
    if (w >= original && /\.webp$/i.test(file)) {
      await copyFile(src, out);
      written++;
      continue;
    }
    await sharp(src)
      .rotate() // respect EXIF orientation
      .resize({ width: Math.min(w, original), withoutEnlargement: true })
      .webp({ quality: QUALITY, effort: 5, smartSubsample: true })
      .toFile(out);
    written++;
  }
  if (original < 2560) {
    console.warn(`  note: ${file} is only ${original}px wide; large screens will see it at that size.`);
  }
}

console.log(`build-images: ${files.length} photos, ${written} files written to ${OUT_DIR}`);
