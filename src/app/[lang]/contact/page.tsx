import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary } from "@/content";
import { branches, delivery, photos, social } from "@/content/site";
import { pick } from "@/content/types";
import { alternatesFor, socialFor } from "@/lib/seo";
import { localizedPath } from "@/i18n/config";
import { PageIntro } from "@/components/layout/PageIntro";
import { ToneSection } from "@/components/motion/ToneSection";
import { Reveal } from "@/components/motion/Reveal";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getDictionary();
  return {
    title: t.nav.contact,
    description: t.pages.contact.lead,
    alternates: alternatesFor(locale, "/contact"),
    ...socialFor(locale, "contact", `${t.nav.contact} | The Brunch`, t.pages.contact.lead),
  };
}

export default async function ContactPage() {
  const { locale, t } = await getDictionary();
  const p = t.pages.contact;

  return (
    <>
      <PageIntro id="contact-page-title" title={t.nav.contact} lead={p.lead} photo={{ src: photos.coffeeTable }} />

      <ToneSection tone="morning" aria-label={t.nav.contact} className="px-gutter relative pb-28 pt-6 md:pb-40">
        {/* By phone: one number per place, set large so it can be read across a room */}
        <section aria-labelledby="contact-phone" className="grid-d gap-y-6">
          <h2 id="contact-phone" className="col-span-2 self-start text-h3 md:col-span-1 md:text-[1.375rem] md:leading-tight">
            {p.byPhone}
          </h2>
          <ul className="col-span-2 border-b border-line md:col-span-2">
            {branches.map((b) => (
              <li key={b.id} className="border-t border-line">
                <Reveal y={16} className="grid gap-x-[var(--col-gap)] gap-y-2 py-6 md:grid-cols-[minmax(0,7fr)_minmax(0,3fr)] md:items-baseline md:py-8">
                  <a href={`tel:${b.phone.tel}`} className="text-h2 tabular-nums hover:text-accent-strong">
                    {b.phone.display}
                  </a>
                  <div className="text-[0.9375rem]">
                    {/* next/link keeps the site's base path */}
                    <Link href={`${localizedPath(locale, "/locations")}#${b.id}`} className="block font-medium hover:underline hover:underline-offset-4">
                      {pick(b.name, locale)}
                    </Link>
                    <span className="block text-muted">{pick(b.address, locale)}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        {/* Online */}
        <section aria-labelledby="contact-online" className="grid-d mt-20 gap-y-6 md:mt-28">
          <h2 id="contact-online" className="col-span-2 self-start text-h3 md:col-span-1 md:text-[1.375rem] md:leading-tight">
            {p.online}
          </h2>
          <ul className="col-span-2 border-b border-line md:col-span-2">
            {[
              { label: "Instagram", handle: social.instagram.handle, url: social.instagram.url },
              { label: "Facebook", handle: social.facebook.handle, url: social.facebook.url },
              { label: t.pages.locations.delivery, handle: delivery.glovo.name, url: delivery.glovo.url },
            ].map((s) => (
              <li key={s.label} className="border-t border-line">
                <Reveal y={16} className="grid gap-x-[var(--col-gap)] gap-y-2 py-6 md:grid-cols-[minmax(0,7fr)_minmax(0,3fr)] md:items-baseline md:py-8">
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-h2 break-all hover:text-accent-strong">
                    {s.handle}
                  </a>
                  <span className="text-[0.9375rem] text-muted">{s.label}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      </ToneSection>
    </>
  );
}
