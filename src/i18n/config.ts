export const locales = ["en", "hy", "ru"] as const;
export type Locale = (typeof locales)[number];

/**
 * Every language has a prefix (`/en/menu`, `/hy/menu`, `/ru/menu`) so the site
 * works as plain static files. The root page sends visitors to a language.
 */
export const defaultLocale: Locale = "en";

export const localeLabels: Record<Locale, { short: string; name: string; htmlLang: string; ogLocale: string }> = {
  en: { short: "EN", name: "English", htmlLang: "en", ogLocale: "en_US" },
  hy: { short: "ՀԱՅ", name: "Հայերեն", htmlLang: "hy", ogLocale: "hy_AM" },
  ru: { short: "РУ", name: "Русский", htmlLang: "ru", ogLocale: "ru_RU" },
};

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Builds a locale-aware internal href with a trailing slash. `path` must start with "/". */
export function localizedPath(locale: Locale, path: string = "/"): string {
  const clean = path.replace(/\/+$/, "");
  return `/${locale}${clean}/`;
}

/** Strips any locale prefix and trailing slash from a pathname, returning the bare route ("/menu"). */
export function stripLocale(pathname: string): string {
  const [, first, ...rest] = pathname.split("/");
  const route = first && hasLocale(first) ? "/" + rest.join("/") : pathname || "/";
  return route.length > 1 ? route.replace(/\/+$/, "") : "/";
}
