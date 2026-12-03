import Link from "next/link";
import { ToneSection } from "@/components/motion/ToneSection";
import { Logo } from "@/components/brand/Logo";
import { LanguageSwitch } from "./LanguageSwitch";
import { localizedPath, type Locale } from "@/i18n/config";
import { branches, directionsUrl, social } from "@/content/site";
import { pick } from "@/content/types";
import type { Dictionary } from "@/content/dictionaries/en";
import { isProposal } from "@/lib/proposal";

type Props = { locale: Locale; t: Dictionary };

export function SiteFooter({ locale, t }: Props) {
  // The build year (the site is static, rebuilt on every change).
  const year = new Date().getFullYear();
  const links = [
    { href: "/menu", label: t.nav.menu },
    { href: "/about", label: t.nav.about },
    { href: "/locations", label: t.nav.locations },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <ToneSection as="footer" tone="night" className="px-gutter relative pb-[calc(2rem+env(safe-area-inset-bottom))] pt-20 md:pt-28">
      <div className="grid-b gap-y-14">
        <div className="col-span-2 lg:col-span-1">
          <Link href={localizedPath(locale)} aria-label={t.nav.homeLabel} className="inline-block">
            <Logo className="h-20 md:h-24" />
          </Link>
        </div>

        <div className="col-span-2">
          <h2 className="text-sm text-muted">{t.footer.addresses}</h2>
          <ul className="mt-6 space-y-5">
            {branches.map((b) => (
              <li key={b.id}>
                <a
                  href={directionsUrl(b)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <span className="block text-lg font-medium group-hover:underline group-hover:underline-offset-4">{pick(b.name, locale)}</span>
                  <span className="block text-sm text-muted">{pick(b.address, locale)}</span>
                </a>
                <a href={`tel:${b.phone.tel}`} className="mt-1 inline-block text-sm tabular-nums text-muted hover:text-fg">
                  {b.phone.display}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm text-muted">{t.footer.explore}</h2>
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

        <div>
          <h2 className="text-sm text-muted">{t.footer.follow}</h2>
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
        <div className="space-y-1">
          {isProposal && <p className="text-fg">{t.footer.proposal}</p>}
          <p>
            © {year} The Brunch Cafe &amp; Kitchen. {t.footer.rights}
          </p>
        </div>
        <LanguageSwitch locale={locale} label={t.nav.language} />
      </div>
    </ToneSection>
  );
}
