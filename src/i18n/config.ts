export const locales = ["en", "hy", "ru"] as const;
export type Locale = (typeof locales)[number];

/** English is served without a prefix (`/menu`); others are prefixed (`/hy/menu`). */
export const defaultLocale: Locale = "en";

export const localeLabels: Record<Locale, { short: string; name: string; htmlLang: string; ogLocale: string }> = {
  en: { short: "EN", name: "English", htmlLang: "en", ogLocale: "en_US" },
  hy: { short: "ՀԱՅ", name: "Հայերեն", htmlLang: "hy", ogLocale: "hy_AM" },
  ru: { short: "РУ", name: "Русский", htmlLang: "ru", ogLocale: "ru_RU" },
};

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Builds a locale-aware internal href. `path` must start with "/". */
export function localizedPath(locale: Locale, path: string = "/"): string {
  const clean = path === "/" ? "" : path;
  if (locale === defaultLocale) return clean || "/";
  return `/${locale}${clean}`;
}

/** Strips any locale prefix from a pathname, returning the bare route ("/menu"). */
export function stripLocale(pathname: string): string {
  const [, first, ...rest] = pathname.split("/");
  if (first && hasLocale(first)) return "/" + rest.join("/");
  return pathname || "/";
}
