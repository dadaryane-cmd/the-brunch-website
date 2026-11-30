import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ToneSection } from "@/components/motion/ToneSection";
import { Logo } from "@/components/brand/Logo";
import { LanguageSwitch } from "./LanguageSwitch";
import { localizedPath, type Locale } from "@/i18n/config";
import { branches, directionsUrl, social } from "@/content/site";
import { pick } from "@/content/types";
import type { Dictionary } from "@/content/dictionaries/en";

type Props = { locale: Locale; t: Dictionary };

export function SiteFooter({ locale, t }: Props) {
  const year = 2026;
  const links = [
    { href: "/menu", label: t.nav.menu },
    { href: "/about", label: t.nav.about },
    { href: "/locations", label: t.nav.locations },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <ToneSection as="footer" tone="night" className="px-gutter relative pb-8 pt-20 md:pt-28">
      <div className="grid gap-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <Link href={localizedPath(locale)} aria-label={t.nav.home} className="inline-block">
            <Logo className="h-20 md:h-24" />
          </Link>
        </div>

        <div className="md:col-span-4">
          <h2 className="text-label text-muted">{t.footer.addresses}</h2>
          <ul className="mt-6 space-y-5">
            {branches.map((b) => (
              <li key={b.id}>
                <a
                  href={directionsUrl(b)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-start gap-2"
                >
                  <span>
                    <span className="block text-lg font-medium">{pick(b.name, locale)}</span>
                    <span className="block text-sm text-muted">{pick(b.address, locale)}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="mt-1 size-4 shrink-0 text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-label text-muted">{t.footer.explore}</h2>
          <ul className="mt-6 space-y-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={localizedPath(locale, l.href)} className="inline-flex min-h-11 items-center text-lg hover:text-accent-strong">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-label text-muted">{t.footer.follow}</h2>
          <ul className="mt-6 space-y-1">
            <li>
              <a href={social.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-lg hover:text-accent-strong">
                Instagram
              </a>
            </li>
            <li>
              <a href={social.facebook.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-lg hover:text-accent-strong">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-20 flex flex-col gap-4 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © <span className="font-numeral text-base">{year}</span> The Brunch Cafe &amp; Kitchen. {t.footer.rights}
        </p>
        <LanguageSwitch locale={locale} label={t.nav.language} />
      </div>
    </ToneSection>
  );
}
