import type { Metadata } from "next";
import { locales, localeLabels, localizedPath, type Locale } from "@/i18n/config";

/** Set NEXT_PUBLIC_SITE_URL to the production domain once it is known. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/** Canonical + hreflang alternates for a route ("/", "/menu", …). */
export function alternatesFor(locale: Locale, route: string): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[localeLabels[l].htmlLang] = localizedPath(l, route);
  languages["x-default"] = localizedPath("en", route);
  return { canonical: localizedPath(locale, route), languages };
}
