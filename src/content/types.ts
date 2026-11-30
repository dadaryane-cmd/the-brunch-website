import type { Locale } from "@/i18n/config";

/** A string that exists in every supported language. */
export type Localized = Record<Locale, string>;

export function pick(value: Localized, locale: Locale): string {
  return value[locale] ?? value.en;
}
