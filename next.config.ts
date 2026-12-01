import type { NextConfig } from "next";
import { deviceSizes, imageSizes } from "./image.config.mjs";

/**
 * STATIC_EXPORT=1 builds a fully static site into `out/` (used for GitHub Pages).
 * BASE_PATH sets the sub-path the site is served from, e.g. "/the-brunch-website".
 */
const staticExport = process.env.STATIC_EXPORT === "1";
const basePath = process.env.BASE_PATH || undefined;

const nextConfig: NextConfig = {
  // Cache Components / PPR are off: every page is fully static, and PPR cannot be used with `output: "export"`.
  trailingSlash: true,
  basePath,
  // One 404 page for addresses that match no language layout (app/global-not-found.tsx).
  experimental: { globalNotFound: true },
  images: {
    deviceSizes,
    imageSizes,
    // Static hosting has no image server: serve the widths pre-rendered by
    // scripts/build-images.mjs through a custom loader instead.
    ...(staticExport && { loader: "custom", loaderFile: "./src/lib/image-loader.ts" }),
  },
  ...(staticExport && { output: "export" }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
