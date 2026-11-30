import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "@/i18n/config";
import { en, type Dictionary } from "./dictionaries/en";
import { hy } from "./dictionaries/hy";
import { ru } from "./dictionaries/ru";

const dictionaries: Record<Locale, Dictionary> = { en, hy, ru };

/** Resolves the current locale from the `[lang]` root segment (Server Components only). */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!hasLocale(value)) notFound();
  return value;
}

export async function getDictionary(): Promise<{ locale: Locale; t: Dictionary }> {
  const locale = await getLocale();
  return { locale, t: dictionaries[locale] };
}

export type { Dictionary };
