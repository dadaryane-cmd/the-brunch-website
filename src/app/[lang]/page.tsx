import { getDictionary } from "@/content";
import { gallery, menuPreview, photos, scenes } from "@/content/site";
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
      <Hero
        t={t.hero}
        day={{ src: photos[scenes.hero.photo], alt: pick(scenes.hero.alt, locale), position: scenes.hero.position }}
        evening={{
          src: photos[scenes.heroEvening.photo],
          alt: pick(scenes.heroEvening.alt, locale),
          position: scenes.heroEvening.position,
        }}
      />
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
        large={{
          src: photos[scenes.atmosphereLarge.photo],
          alt: pick(scenes.atmosphereLarge.alt, locale),
          position: scenes.atmosphereLarge.position,
        }}
        small={{
          src: photos[scenes.atmosphereSmall.photo],
          alt: pick(scenes.atmosphereSmall.alt, locale),
          position: scenes.atmosphereSmall.position,
        }}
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
