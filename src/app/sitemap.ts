import type { MetadataRoute } from "next";
import { locales, localeLabels, localizedPath } from "@/i18n/config";
import { absoluteUrl } from "@/lib/seo";
import { isProposal } from "@/lib/proposal";

// Built once as a static file (required for the static export).
export const dynamic = "force-static";

const ROUTES = ["/", "/menu", "/about", "/locations", "/contact"] as const;

/** Every page in every language, each listing its other-language versions. Empty in proposal mode. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (isProposal) return [];
  return ROUTES.flatMap((route) =>
    locales.map((locale) => ({
      url: absoluteUrl(localizedPath(locale, route)),
      changeFrequency: route === "/menu" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "/" ? 1 : 0.8,
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((l) => [localeLabels[l].htmlLang, absoluteUrl(localizedPath(l, route))])),
          "x-default": absoluteUrl(localizedPath("en", route)),
        },
      },
    })),
  );
}
