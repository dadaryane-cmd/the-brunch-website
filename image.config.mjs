/**
 * Responsive image settings, shared by next.config.ts and scripts/build-images.mjs.
 *
 * Every photo in PHOTO_DIR is pre-rendered at each width below (never wider
 * than the original), so static hosting can serve a proper srcset.
 */
export const deviceSizes = [640, 828, 1080, 1440, 1920, 2560, 3200];
export const imageSizes = [96, 160, 256, 384];
export const allWidths = [...imageSizes, ...deviceSizes];

export const PHOTO_DIR = "src/assets/photos";
/** Output folder, served at `<basePath>/img/`. Generated; not committed. */
export const OUT_DIR = "public/img";
/** WebP quality (Next's own optimiser defaults to 75). */
export const QUALITY = 82;
