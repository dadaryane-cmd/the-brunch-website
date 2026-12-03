import { getDictionary } from "@/content";
import { branches, gallery, insideArches, menuPreview, photos, scenes, social } from "@/content/site";
import { pick } from "@/content/types";
import { localizedPath, type Locale } from "@/i18n/config";
import { absoluteUrl } from "@/lib/seo";
import { Hero } from "@/components/sections/Hero";
import { Statement } from "@/components/sections/Statement";
import { PhotoBand } from "@/components/sections/PhotoBand";
import { Reviews } from "@/components/sections/Reviews";
import { Gallery } from "@/components/sections/Gallery";
import { MenuIndex } from "@/components/sections/MenuIndex";
import { Atmosphere } from "@/components/sections/Atmosphere";
import { Locations } from "@/components/sections/Locations";
import { InstagramStrip } from "@/components/sections/InstagramStrip";
import { Closing } from "@/components/sections/Closing";

/**
 * schema.org: the restaurant as a whole, with its three branches as departments
 * (name, address, phone; opening hours left out until confirmed).
 */
function restaurantJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "The Brunch Cafe & Kitchen",
    url: absoluteUrl(localizedPath(locale)),
    logo: absoluteUrl("/brand/logo-on-green.svg"),
    image: absoluteUrl(`/og/home-${locale}.jpg`),
    hasMenu: absoluteUrl(localizedPath(locale, "/menu")),
    address: { "@type": "PostalAddress", addressLocality: "Yerevan", addressCountry: "AM" },
    sameAs: [social.instagram.url, social.facebook.url],
    department: branches.map((b) => ({
      "@type": "Restaurant",
      name: `The Brunch Cafe & Kitchen, ${pick(b.name, "en")}`,
      telephone: b.phone.tel,
      address: {
        "@type": "PostalAddress",
        streetAddress: pick(b.address, "en").replace(/, Yerevan$/, ""),
        addressLocality: "Yerevan",
        addressCountry: "AM",
      },
    })),
  };
}

export default async function HomePage() {
  const { locale, t } = await getDictionary();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd(locale)) }} />
      <Hero t={t.hero} photo={photos[scenes.hero.photo]} alt={pick(scenes.hero.alt, locale)} position={scenes.hero.position} menuHref={localizedPath(locale, "/menu")} locationsHref={localizedPath(locale, "/locations")} />
      <Statement
        t={t.statement}
        photo={{
          src: photos.coffeeTable,
          alt: pick({ en: "Cappuccino and pastries", hy: "Կապուչինո և խմորեղեն", ru: "Капучино и выпечка" }, locale),
        }}
      />
      <Gallery title={t.gallery.title} items={gallery.map((g) => ({ src: photos[g.photo], title: pick(g.title, locale) }))} />
      <MenuIndex
        title={t.menu.title}
        cta={t.menu.cta}
        href={localizedPath(locale, "/menu")}
        items={menuPreview.map((m) => ({
          category: pick(m.category, locale),
          name: pick(m.name, locale),
          description: pick(m.description, locale),
          src: photos[m.photo],
        }))}
      />
      <PhotoBand
        src={photos.pastaPass}
        alt={pick({ en: "Pasta at the kitchen pass", hy: "Մակարոնեղենը՝ խոհանոցից", ru: "Паста на раздаче" }, locale)}
        position="50% 45%"
      />
      <Atmosphere
        title={t.atmosphere.title}
        body={t.atmosphere.body}
        arches={insideArches.map((a) => ({
          src: photos[a.photo],
          alt: pick(a.alt, locale),
          caption: pick(a.caption, locale),
          position: a.position,
        }))}
      />
      <Reviews t={t.reviews} locale={locale} />
      <Locations t={t.locations} locale={locale} />
      <InstagramStrip t={t.instagram} />
      <Closing
        t={t.closing}
        photo={{ src: photos[scenes.closing.photo], alt: pick(scenes.closing.alt, locale), position: scenes.closing.position }}
      />
    </>
  );
}
