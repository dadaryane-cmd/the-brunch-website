import { getDictionary } from "@/content";
import { gallery, menuPreview, photos } from "@/content/site";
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
      <Hero t={t.hero} photo={photos.saladRose} alt={pick(gallery[0].title, locale)} />
      <Statement t={t.statement} />
      <Gallery
        label={t.gallery.label}
        title={t.gallery.title}
        hint={t.gallery.hint}
        items={gallery.map((g) => ({ src: photos[g.photo], title: pick(g.title, locale), note: pick(g.note, locale) }))}
      />
      <MenuIndex
        label={t.menu.label}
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
        label={t.atmosphere.label}
        title={t.atmosphere.title}
        body={t.atmosphere.body}
        large={{ src: photos.interiorArches, alt: pick(gallery[3].title, locale) }}
        small={{ src: photos.interiorWindow, alt: pick(gallery[1].title, locale) }}
      />
      <Locations t={t.locations} locale={locale} />
      <InstagramStrip t={t.instagram} />
      <Closing t={t.closing} />
    </>
  );
}
