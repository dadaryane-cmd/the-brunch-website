import type { NextConfig } from "next";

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
  ...(staticExport && {
    output: "export",
    // GitHub Pages has no image optimisation server.
    images: { unoptimized: true },
  }),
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
