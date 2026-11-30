import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { ToneSection } from "@/components/motion/ToneSection";
import { Reveal, LineReveal } from "@/components/motion/Reveal";
import { BrandLine } from "@/components/brand/BrandLine";
import { SectionLabel } from "./SectionLabel";
import { branches, directionsUrl, social } from "@/content/site";
import { pick } from "@/content/types";
import { localizedPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/content/dictionaries/en";

/** Branches as chapters: the place name is the headline, the address its subtitle. */
export function Locations({ t, locale }: { t: Dictionary["locations"]; locale: Locale }) {
  return (
    <ToneSection tone="evening" aria-labelledby="locations-title" className="px-gutter relative py-28 md:py-44">
      <SectionLabel index="05" label={t.label} />
      <LineReveal as="h2" lines={[t.title]} className="text-h2 mt-8 max-w-[14ch]" />

      <div className="relative mt-20 md:mt-28">
        <BrandLine className="absolute -left-[var(--gutter)] -top-10 w-[70vw]" />
        <ol className="border-b border-line">
          {branches.map((b, i) => (
            <li key={b.id} className="border-t border-line">
              <Reveal y={20} className="grid gap-6 py-10 md:grid-cols-12 md:items-end md:gap-8 md:py-14">
                <span className="font-numeral text-3xl leading-none text-accent md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-h1 md:col-span-7">{pick(b.name, locale)}</h3>
                <div className="space-y-4 md:col-span-4">
                  <p className="text-[0.9375rem] text-muted">{pick(b.address, locale)}</p>
                  {b.hours ? (
                    <p>
                      <span className="text-label mr-3 text-muted">{t.daily}</span>
                      <span className="font-numeral text-2xl">
                        {b.hours.opens}–{b.hours.closes}
                      </span>
                    </p>
                  ) : (
                    <a href={social.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-[0.9375rem] underline decoration-line underline-offset-4">
                      {t.hoursOnInstagram}
                    </a>
                  )}
                  <a
                    href={directionsUrl(b)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-11 items-center gap-2 font-medium text-accent-strong"
                  >
                    {t.directions}
                    <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <Link href={localizedPath(locale, "/locations")} className="group mt-12 inline-flex min-h-11 items-center gap-3 border-b border-current pb-1 font-medium">
        {t.all}
        <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </ToneSection>
  );
}
