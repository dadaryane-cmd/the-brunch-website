import type { Metadata } from "next";
import Image from "next/image";
import { getDictionary } from "@/content";
import { menu, menuIsPreview, tagLabels, type MenuItem } from "@/content/menu";
import { delivery, photos } from "@/content/site";
import { pick } from "@/content/types";
import { alternatesFor, siteUrl, socialFor } from "@/lib/seo";
import { localizedPath, type Locale } from "@/i18n/config";
import { ToneSection } from "@/components/motion/ToneSection";
import { LineReveal } from "@/components/motion/Reveal";
import { ArchPhoto } from "@/components/motion/ArchPhoto";
import { BrandLine } from "@/components/brand/BrandLine";
import { MenuCategoryNav } from "@/components/menu/MenuCategoryNav";
import { Button } from "@/components/ui/Button";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getDictionary();
  return {
    title: t.nav.menu,
    alternates: alternatesFor(locale, "/menu"),
    ...socialFor(locale, "menu", `${t.nav.menu} | The Brunch`, t.meta.description),
  };
}

const NUMBER_LOCALE: Record<Locale, string> = { en: "en-US", hy: "hy-AM", ru: "ru-RU" };

function formatPrice(price: number, locale: Locale) {
  return `${new Intl.NumberFormat(NUMBER_LOCALE[locale]).format(price)} ֏`;
}

/** schema.org Menu for search engines, from the same data as the page. Not output for the sample menu. */
function menuJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: "The Brunch Cafe & Kitchen",
    inLanguage: locale,
    url: `${siteUrl.replace(/\/$/, "")}${localizedPath(locale, "/menu")}`,
    hasMenuSection: menu.map((c) => ({
      "@type": "MenuSection",
      name: pick(c.name, locale),
      hasMenuItem: c.items.map((i) => ({
        "@type": "MenuItem",
        name: pick(i.name, locale),
        ...(i.description && { description: pick(i.description, locale) }),
        ...(i.price !== undefined && {
          offers: { "@type": "Offer", price: i.price, priceCurrency: "AMD" },
        }),
      })),
    })),
  };
}

function MenuRow({ item, locale }: { item: MenuItem; locale: Locale }) {
  const photo = item.photo ? photos[item.photo] : null;
  return (
    <li className="group/row border-t border-line transition-opacity duration-500 [@media(hover:hover)]:group-hover/list:opacity-40 [@media(hover:hover)]:hover:!opacity-100">
      <div className="grid grid-cols-[minmax(0,1fr)_5.5rem] items-center gap-x-[var(--col-gap)] py-5 md:grid-cols-[minmax(0,7fr)_minmax(0,3fr)] md:py-7">
        <div className="min-w-0">
          <div className="flex items-baseline justify-between gap-6">
            <h3 className="relative text-[1.375rem] font-medium leading-tight tracking-[-0.01em] md:text-[1.75rem]">
              {pick(item.name, locale)}
            </h3>
            {item.price !== undefined && (
              <p className="shrink-0 text-[1.0625rem] tabular-nums">{formatPrice(item.price, locale)}</p>
            )}
          </div>
          {item.description && <p className="mt-2 text-[0.9375rem] text-muted">{pick(item.description, locale)}</p>}
          {item.tags && item.tags.length > 0 && (
            <p className="mt-2 text-sm text-muted">{item.tags.map((tag) => pick(tagLabels[tag], locale)).join(", ")}</p>
          )}
        </div>
        {photo ? (
          <div className="relative aspect-[4/5] overflow-hidden md:aspect-[4/3] md:w-44 md:justify-self-end lg:w-52">
            <Image
              src={photo}
              alt=""
              fill
              sizes="(min-width: 64rem) 208px, (min-width: 48rem) 176px, 88px"
              className="object-cover transition-transform duration-700 ease-[var(--ease-brunch)] group-hover/row:scale-[1.06]"
            />
          </div>
        ) : (
          <div aria-hidden />
        )}
      </div>
    </li>
  );
}

export default async function MenuPage() {
  const { locale, t } = await getDictionary();
  const hasPrices = menu.some((c) => c.items.some((i) => i.price !== undefined));

  return (
    <>
      {!menuIsPreview && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(menuJsonLd(locale)) }} />}

      {/* Title and an arch, on the module grid */}
      <ToneSection tone="morning" aria-labelledby="menu-page-title" className="px-gutter relative pb-16 pt-[calc(var(--header-h)+env(safe-area-inset-top,0px)+3rem)] md:pb-24 md:pt-[calc(var(--header-h)+5rem)]">
        <div className="grid-b items-end gap-y-10">
          <div className="col-span-2 lg:col-span-3">
            <LineReveal as="h1" id="menu-page-title" lines={[t.nav.menu]} className="text-display" />
          </div>
          <ArchPhoto
            src={photos.pastaPass}
            alt=""
            sizes="(min-width: 64rem) 40vw, 60vw"
            aspect="aspect-[4/5]"
            className="col-span-2 ml-auto w-3/5 lg:w-full"
          />
        </div>
        <BrandLine className="mt-14 w-[56vw] -translate-x-[var(--gutter)] md:mt-20" />
      </ToneSection>

      <ToneSection tone="morning" aria-label={t.nav.menu} className="relative pb-28 md:pb-40">
        <MenuCategoryNav label={t.menuPage.sections} categories={menu.map((c) => ({ id: c.id, name: pick(c.name, locale) }))} />

        <div className="px-gutter">
          {menu.map((category) => (
            <section
              key={category.id}
              id={`menu-${category.id}`}
              aria-labelledby={`menu-${category.id}-title`}
              className="menu-section grid-d gap-y-6 pt-14 md:pt-16"
            >
              {/* Category name runs alongside its dishes on wide screens */}
              <h2
                id={`menu-${category.id}-title`}
                className="menu-cat-title col-span-2 self-start text-h3 md:sticky md:col-span-1 md:text-[1.375rem] md:leading-tight"
              >
                {pick(category.name, locale)}
              </h2>
              <ul className="group/list col-span-2 md:col-span-2">
                {category.items.map((item) => (
                  <MenuRow key={item.id} item={item} locale={locale} />
                ))}
              </ul>
            </section>
          ))}
          {/* Closing rule under the last dish */}
          <div className="grid-d">
            <div aria-hidden className="col-span-2 border-t border-line md:col-start-2" />
          </div>

          <div className="grid-d mt-16 gap-y-8 md:mt-24">
            <div aria-hidden className="hidden md:block" />
            <div className="col-span-2 space-y-8 md:col-span-1">
              {(hasPrices || menuIsPreview) && (
                <div className="space-y-2 text-[0.9375rem] text-muted">
                  {hasPrices && <p>{t.menuPage.prices}</p>}
                  {menuIsPreview && <p>{t.menuPage.preview}</p>}
                </div>
              )}
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button href={localizedPath(locale, "/locations")} variant="primary" on="tone" fullOnMobile>
                  {t.hero.findCta}
                </Button>
                <Button href={delivery.glovo.url} target="_blank" rel="noopener noreferrer" variant="secondary" on="tone" fullOnMobile>
                  {t.menuPage.delivery}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </ToneSection>
    </>
  );
}
