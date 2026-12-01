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

export type OgPage = "home" | "menu" | "about" | "locations" | "contact";

/** Absolute URL on the site (includes the base path in siteUrl). */
export const absoluteUrl = (path: string) => `${siteUrl.replace(/\/$/, "")}${path}`;

/**
 * Link-preview metadata for a page: the share image rendered by
 * scripts/build-og.mjs (public/og/<page>-<lang>.jpg), with title and description.
 * Set per page, since a page's openGraph replaces the layout's rather than merging.
 */
export function socialFor(locale: Locale, page: OgPage, title: string, description: string): Pick<Metadata, "openGraph" | "twitter"> {
  const route = page === "home" ? "/" : `/${page}`;
  const image = { url: absoluteUrl(`/og/${page}-${locale}.jpg`), width: 1200, height: 630, alt: title };
  return {
    openGraph: {
      type: "website",
      siteName: "The Brunch Cafe & Kitchen",
      locale: localeLabels[locale].ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeLabels[l].ogLocale),
      url: absoluteUrl(localizedPath(locale, route)),
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
