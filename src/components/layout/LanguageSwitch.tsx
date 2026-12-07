"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeLabels, locales, localizedPath, stripLocale, type Locale } from "@/i18n/config";

type Props = {
  locale: Locale;
  label: string;
  className?: string;
  size?: "sm" | "lg";
  /** tone: the page's text colours (header). dark: light text for the dark phone menu. */
  on?: "tone" | "dark";
};

const COLORS = {
  tone: { active: "text-fg", inactive: "text-muted hover:text-fg" },
  dark: { active: "text-plaster", inactive: "text-plaster/70 hover:text-plaster" },
} as const;

/**
 * EN / ՀԱՅ / РУ, keeping the visitor on the same page. Inactive languages use
 * the tone's muted colour (4.5:1 or more), not transparency, so they stay readable.
 * The accessible name starts with the visible code, then the full name.
 */
export function LanguageSwitch({ locale, label, className = "", size = "sm", on = "tone" }: Props) {
  const pathname = usePathname() ?? "/";
  const route = stripLocale(pathname);

  return (
    <nav aria-label={label} className={className}>
      <ul className={`flex items-center ${size === "lg" ? "gap-6 text-lg" : "gap-3 text-[0.8125rem]"}`}>
        {locales.map((l) => {
          const active = l === locale;
          return (
            <li key={l}>
              <Link
                href={localizedPath(l, route)}
                hrefLang={localeLabels[l].htmlLang}
                lang={localeLabels[l].htmlLang}
                aria-current={active ? "true" : undefined}
                aria-label={`${localeLabels[l].short} ${localeLabels[l].name}`}
                className={`relative inline-flex min-h-11 items-center font-medium transition-colors duration-300 ${
                  active ? COLORS[on].active : COLORS[on].inactive
                }`}
              >
                {localeLabels[l].short}
                {active && (
                  <span aria-hidden className="absolute inset-x-0 bottom-2.5 h-px origin-left -rotate-[7.5deg] bg-accent" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
