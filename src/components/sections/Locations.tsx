import Link from "next/link";
import { ToneSection } from "@/components/motion/ToneSection";
import { Reveal, LineReveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { branches, directionsUrl, social } from "@/content/site";
import { pick } from "@/content/types";
import { localizedPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/content/dictionaries/en";

/**
 * The three places side by side (stacked on phones): name, address, phone,
 * opening hours and a map button each. The full details are on the Locations page.
 */
export function Locations({ t, locale }: { t: Dictionary["locations"]; locale: Locale }) {
  return (
    <ToneSection id="locations" tone="evening" aria-labelledby="locations-title" className="px-gutter relative py-20 md:py-28">
      <div className="grid-b gap-y-6 lg:items-end">
        <LineReveal as="h2" id="locations-title" lines={[t.title]} className="text-h2 col-span-2 lg:col-span-3" />
        <Link
          href={localizedPath(locale, "/locations")}
          className="col-span-2 inline-flex min-h-11 w-fit items-center underline decoration-1 underline-offset-[6px] hover:decoration-2 lg:justify-self-end"
        >
          {t.all}
        </Link>
      </div>

      <ol className="mt-12 grid gap-x-[var(--col-gap)] md:mt-16 lg:grid-cols-3">
        {branches.map((b, i) => (
          <li key={b.id} className="border-t border-line">
            <Reveal y={20} delay={i * 0.08} className="flex h-full flex-col gap-6 pb-10 pt-8 lg:pb-0">
              <h3 className="text-h2">{pick(b.name, locale)}</h3>
              <div className="space-y-2 text-[1.0625rem]">
                <p className="text-muted">{pick(b.address, locale)}</p>
                <p>
                  <a href={`tel:${b.phone.tel}`} className="tabular-nums underline decoration-1 underline-offset-[6px] hover:decoration-2">
                    {b.phone.display}
                  </a>
                </p>
                {b.hours ? (
                  <p>
                    {t.openDaily} <span className="tabular-nums">{b.hours.opens}–{b.hours.closes}</span>
                  </p>
                ) : (
                  <p>
                    <a href={social.instagram.url} target="_blank" rel="noopener noreferrer" className="underline decoration-1 underline-offset-[6px] hover:decoration-2">
                      {t.hoursOnInstagram}
                    </a>
                  </p>
                )}
              </div>
              <div className="mt-auto pt-2">
                <Button href={directionsUrl(b)} target="_blank" rel="noopener noreferrer" variant="secondary" on="tone">
                  {t.directions}
                </Button>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </ToneSection>
  );
}
