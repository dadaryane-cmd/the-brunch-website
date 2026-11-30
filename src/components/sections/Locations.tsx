import Link from "next/link";
import { ToneSection } from "@/components/motion/ToneSection";
import { Reveal, LineReveal } from "@/components/motion/Reveal";
import { BrandLine } from "@/components/brand/BrandLine";
import { OpenStatus } from "./OpenStatus";
import { branches, directionsUrl, social } from "@/content/site";
import { pick } from "@/content/types";
import { localizedPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/content/dictionaries/en";

/** Each branch: the place name set large, with address, hours and a map link. */
export function Locations({ t, locale }: { t: Dictionary["locations"]; locale: Locale }) {
  return (
    <ToneSection tone="evening" aria-labelledby="locations-title" className="px-gutter relative py-28 md:py-44">
      <LineReveal as="h2" id="locations-title" lines={[t.title]} className="text-h2 max-w-[14ch]" />

      <div className="relative mt-20 md:mt-28">
        <BrandLine className="absolute -left-[var(--gutter)] -top-10 w-[70vw]" />
        <ol className="border-b border-line">
          {branches.map((b) => (
            <li key={b.id} className="border-t border-line">
              <Reveal y={20} className="grid gap-6 py-10 md:grid-cols-12 md:items-end md:gap-8 md:py-14">
                <h3 className="text-h1 md:col-span-8">{pick(b.name, locale)}</h3>
                <div className="space-y-3 md:col-span-4">
                  <p className="text-[0.9375rem] text-muted">{pick(b.address, locale)}</p>
                  <a href={`tel:${b.phone.tel}`} className="flex min-h-11 w-fit items-center text-[0.9375rem] tabular-nums hover:underline hover:underline-offset-[6px]">
                    {b.phone.display}
                  </a>
                  {b.hours ? (
                    <>
                      <p className="text-[0.9375rem]">
                        {t.openDaily} <span className="tabular-nums">{b.hours.opens}–{b.hours.closes}</span>
                      </p>
                      {/* Live status only once the hours are confirmed by the restaurant. */}
                      {b.hoursVerified && <OpenStatus hours={b.hours} openNow={t.openNow} closedNow={t.closedNow} />}
                    </>
                  ) : (
                    <a href={social.instagram.url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 w-fit items-center text-[0.9375rem] underline decoration-1 underline-offset-[6px] hover:decoration-2">
                      {t.hoursOnInstagram}
                    </a>
                  )}
                  <a
                    href={directionsUrl(b)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 w-fit items-center text-[0.9375rem] underline decoration-1 underline-offset-[6px] hover:decoration-2"
                  >
                    {t.directions}
                  </a>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <Link href={localizedPath(locale, "/locations")} className="mt-12 inline-flex min-h-11 items-center underline decoration-1 underline-offset-[6px] hover:decoration-2">
        {t.all}
      </Link>
    </ToneSection>
  );
}
