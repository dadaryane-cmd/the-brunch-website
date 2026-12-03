import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { isProposal } from "@/lib/proposal";

// Built once as a static file (required for the static export).
export const dynamic = "force-static";

/**
 * Note: on GitHub Pages under /the-brunch-website/ search engines read
 * robots.txt from the domain root, not from here. It takes effect once the
 * site has its own domain.
 */
export default function robots(): MetadataRoute.Robots {
  if (isProposal) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
