import type { Metadata } from "next";
import { getDictionary } from "@/content";
import { insideArches, photos } from "@/content/site";
import { pick } from "@/content/types";
import { alternatesFor, socialFor } from "@/lib/seo";
import { localizedPath } from "@/i18n/config";
import { PageIntro } from "@/components/layout/PageIntro";
import { ToneSection } from "@/components/motion/ToneSection";
import { LineReveal, Reveal } from "@/components/motion/Reveal";
import { ArchPhoto } from "@/components/motion/ArchPhoto";
import { Button } from "@/components/ui/Button";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getDictionary();
  return {
    title: t.nav.about,
    description: t.pages.about.lead,
    alternates: alternatesFor(locale, "/about"),
    ...socialFor(locale, "about", `${t.nav.about} | The Brunch`, t.pages.about.lead),
  };
}

/*
 * About is kept to facts we have: what The Brunch serves, where, and what the
 * rooms and the food look like. The story (when it opened, who is behind it)
 * belongs here once the restaurant provides it.
 */
export default async function AboutPage() {
  const { locale, t } = await getDictionary();
  const p = t.pages.about;

  return (
    <>
      <PageIntro id="about-page-title" title={t.nav.about} lead={p.lead} photo={{ src: photos.neonSign, position: "42% 50%" }} />

      {/* What it is, then the rooms as a wall of arches */}
      <ToneSection tone="afternoon" aria-labelledby="about-rooms" className="px-gutter relative py-24 md:py-36">
        <div className="grid-b gap-y-16">
          <Reveal className="col-span-2 lg:col-span-4">
            <p className="text-statement">{p.body}</p>
          </Reveal>

          <div className="col-span-2 lg:col-span-2 lg:self-end lg:pb-12">
            <LineReveal as="h2" id="about-rooms" lines={[p.roomsTitle]} className="text-h1" />
          </div>
          <div className="col-span-2 grid grid-cols-3 gap-x-[var(--col-gap)] lg:col-span-3">
            {insideArches.map((a, i) => (
              <ArchPhoto
                key={a.photo}
                src={photos[a.photo]}
                alt={pick(a.alt, locale)}
                caption={pick(a.caption, locale)}
                position={a.position}
                aspect="aspect-[5/8]"
                delay={i * 0.12}
                sizes="(min-width: 64rem) 20vw, 30vw"
              />
            ))}
          </div>
        </div>
      </ToneSection>

      {/* The kitchen: a large photo and a smaller one, with the way to the menu */}
      <ToneSection tone="evening" aria-labelledby="about-kitchen" className="px-gutter relative py-24 md:py-36">
        <div className="grid-b gap-y-14 lg:items-end">
          <div className="col-span-2 lg:col-span-3">
            <ArchPhoto
              src={photos.frenchToastApron}
              alt={pick({ en: "French toast with berries and cream", hy: "Ֆրանսիական տոստ հատապտուղներով և սերուցքով", ru: "Французский тост с ягодами и сливками" }, locale)}
              aspect="aspect-[4/5] lg:aspect-[5/6]"
              sizes="(min-width: 64rem) 60vw, 100vw"
            />
          </div>
          <div className="col-span-2 space-y-10 lg:pb-4">
            <LineReveal as="h2" id="about-kitchen" lines={[p.kitchenTitle]} className="text-h2" />
            <Reveal>
              <p className="text-lead text-muted">{p.kitchenBody}</p>
            </Reveal>
            <ArchPhoto
              src={photos.brunchPlateWine}
              alt={pick({ en: "Brunch plate with eggs and salad", hy: "Բրանչի ափսե՝ ձվով և աղցանով", ru: "Бранч-тарелка с яйцами и салатом" }, locale)}
              aspect="aspect-[3/4]"
              sizes="(min-width: 64rem) 30vw, 60vw"
              className="w-3/5 lg:w-4/5"
            />
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href={localizedPath(locale, "/menu")} variant="primary" on="tone" fullOnMobile>
                {t.hero.menuCta}
              </Button>
              <Button href={localizedPath(locale, "/locations")} variant="secondary" on="tone" fullOnMobile>
                {t.hero.findCta}
              </Button>
            </div>
          </div>
        </div>
      </ToneSection>
    </>
  );
}
