"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeLabels, locales, localizedPath, stripLocale, type Locale } from "@/i18n/config";

type Props = { locale: Locale; label: string; className?: string; size?: "sm" | "lg" };

/** EN · ՀԱՅ · РУ — keeps the visitor on the same page. */
export function LanguageSwitch({ locale, label, className = "", size = "sm" }: Props) {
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
                aria-label={localeLabels[l].name}
                className={`relative inline-flex min-h-11 items-center font-semibold tracking-[0.08em] transition-opacity duration-300 ${
                  active ? "opacity-100" : "opacity-45 hover:opacity-100"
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
