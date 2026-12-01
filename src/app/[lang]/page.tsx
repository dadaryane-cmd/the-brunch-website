import { getDictionary } from "@/content";
import { gallery, insideArches, menuPreview, photos, scenes } from "@/content/site";
import { pick } from "@/content/types";
import { localizedPath } from "@/i18n/config";
import { Hero } from "@/components/sections/Hero";
import { Statement } from "@/components/sections/Statement";
import { Gallery } from "@/components/sections/Gallery";
import { MenuIndex } from "@/components/sections/MenuIndex";
import { Atmosphere } from "@/components/sections/Atmosphere";
import { Locations } from "@/components/sections/Locations";
import { InstagramStrip } from "@/components/sections/InstagramStrip";
import { Closing } from "@/components/sections/Closing";

export default async function HomePage() {
  const { locale, t } = await getDictionary();

  return (
    <>
      <Hero t={t.hero} photo={photos[scenes.hero.photo]} alt={pick(scenes.hero.alt, locale)} position={scenes.hero.position} menuHref={localizedPath(locale, "/menu")} locationsHref={localizedPath(locale, "/locations")} />
      <Statement t={t.statement} />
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
      <Locations t={t.locations} locale={locale} />
      <InstagramStrip t={t.instagram} />
      <Closing
        t={t.closing}
        photo={{ src: photos[scenes.closing.photo], alt: pick(scenes.closing.alt, locale), position: scenes.closing.position }}
      />
    </>
  );
}
