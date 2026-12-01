import type { Metadata } from "next";
import { getDictionary } from "@/content";
import { branches, directionsUrl, photos, social, yandexMapsUrl } from "@/content/site";
import { pick } from "@/content/types";
import { alternatesFor, siteUrl, socialFor } from "@/lib/seo";
import { localizedPath, type Locale } from "@/i18n/config";
import { PageIntro } from "@/components/layout/PageIntro";
import { ToneSection } from "@/components/motion/ToneSection";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getDictionary();
  return {
    title: t.nav.locations,
    description: t.pages.locations.lead,
    alternates: alternatesFor(locale, "/locations"),
    ...socialFor(locale, "locations", `${t.nav.locations} | The Brunch`, t.pages.locations.lead),
  };
}

/**
 * schema.org Restaurant per branch: name, address and phone only. Opening hours
 * are left out until the restaurant confirms them (see `hoursVerified`).
 */
function branchesJsonLd(locale: Locale) {
  return branches.map((b) => ({
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: `The Brunch Cafe & Kitchen, ${pick(b.name, "en")}`,
    url: `${siteUrl.replace(/\/$/, "")}${localizedPath(locale, "/locations")}`,
    telephone: b.phone.tel,
    address: {
      "@type": "PostalAddress",
      streetAddress: pick(b.address, "en").replace(/, Yerevan$/, ""),
      addressLocality: "Yerevan",
      addressCountry: "AM",
    },
    sameAs: [social.instagram.url, social.facebook.url],
  }));
}

export default async function LocationsPage() {
  const { locale, t } = await getDictionary();
  const p = t.pages.locations;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(branchesJsonLd(locale)) }} />

      <PageIntro id="locations-page-title" title={t.nav.locations} lead={p.lead} photo={{ src: photos.terrace, position: "50% 55%" }} />

      <ToneSection tone="evening" aria-labelledby="locations-page-title" className="px-gutter relative pb-28 pt-6 md:pb-40">
        <ul className="border-b border-line">
          {branches.map((b) => (
            <li key={b.id} id={b.id} className="border-t border-line">
              <Reveal y={20} className="grid-b gap-y-8 py-12 md:py-16 lg:items-start">
                <h2 className="text-h1 col-span-2 lg:col-span-3">{pick(b.name, locale)}</h2>

                <div className="col-span-2 space-y-8">
                  <dl className="grid gap-x-[var(--col-gap)] gap-y-5 text-[1.0625rem] sm:grid-cols-[minmax(0,9rem)_1fr]">
                    <dt className="text-sm text-muted sm:pt-1">{p.address}</dt>
                    <dd>{pick(b.address, locale)}</dd>
                    <dt className="text-sm text-muted sm:pt-1">{p.phone}</dt>
                    <dd>
                      <a href={`tel:${b.phone.tel}`} className="tabular-nums underline decoration-1 underline-offset-[6px] hover:decoration-2">
                        {b.phone.display}
                      </a>
                    </dd>
                    <dt className="text-sm text-muted sm:pt-1">{p.hours}</dt>
                    <dd>
                      {b.hours ? (
                        <>
                          {t.locations.openDaily}{" "}
                          <span className="tabular-nums">
                            {b.hours.opens}–{b.hours.closes}
                          </span>
                        </>
                      ) : (
                        <a href={social.instagram.url} target="_blank" rel="noopener noreferrer" className="underline decoration-1 underline-offset-[6px] hover:decoration-2">
                          {t.locations.hoursOnInstagram}
                        </a>
                      )}
                    </dd>
                  </dl>

                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <Button href={directionsUrl(b)} target="_blank" rel="noopener noreferrer" variant="primary" on="tone" fullOnMobile>
                      {p.googleMaps}
                    </Button>
                    <Button href={yandexMapsUrl(b)} target="_blank" rel="noopener noreferrer" variant="secondary" on="tone" fullOnMobile>
                      {p.yandexMaps}
                    </Button>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </ToneSection>
    </>
  );
}
