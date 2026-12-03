import { ToneSection } from "@/components/motion/ToneSection";
import { LineReveal, Reveal } from "@/components/motion/Reveal";
import { featuredReview, googleReviewsUrl, reviews, type Review } from "@/content/reviews";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/content/dictionaries/en";

type Props = { t: Dictionary["reviews"]; locale: Locale };

function Stars({ rating, label }: { rating: number; label: string }) {
  return (
    <span role="img" aria-label={label.replace("{n}", String(rating))} className="text-[0.8125rem] tracking-[0.15em] text-accent-strong">
      {"★".repeat(rating)}
      <span className="opacity-30">{"★".repeat(5 - rating)}</span>
    </span>
  );
}

function Attribution({ r, t, locale }: { r: Review; t: Dictionary["reviews"]; locale: Locale }) {
  return (
    <figcaption className="mt-5 space-y-1 text-[0.9375rem]">
      <span className="flex flex-wrap items-center gap-x-3">
        <span className="font-medium">{r.name}</span>
        <Stars rating={r.rating} label={t.stars} />
      </span>
      <span className="block text-muted">
        {t.source}
        {r.original !== locale && `. ${t.translatedFrom[r.original]}`}
      </span>
    </figcaption>
  );
}

/**
 * Guest reviews from Google: one large quote written in the page's language,
 * the others in a row below, separated by hairlines (no cards).
 */
export function Reviews({ t, locale }: Props) {
  const featured = reviews.find((r) => r.id === featuredReview[locale]) ?? reviews[0];
  const rest = reviews.filter((r) => r.id !== featured.id);

  return (
    <ToneSection tone="afternoon" aria-labelledby="reviews-title" className="px-gutter relative pb-20 md:pb-28">
      <div className="grid-b gap-y-10 border-t border-line pt-14 md:pt-20">
        <div className="col-span-2">
          <LineReveal as="h2" id="reviews-title" lines={[t.title]} className="text-h2" />
          <Reveal delay={0.1}>
            <p className="text-lead mt-4">{t.lead}</p>
            <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center underline decoration-1 underline-offset-[6px] hover:decoration-2">
              {t.more}
            </a>
          </Reveal>
        </div>
        <Reveal className="col-span-2 lg:col-span-3">
          <figure lang={featured.original === locale ? undefined : locale}>
            <blockquote className="text-h3">
              <p>{featured.text[locale]}</p>
            </blockquote>
            <Attribution r={featured} t={t} locale={locale} />
          </figure>
        </Reveal>
      </div>

      <ul className="mt-14 grid gap-x-[var(--col-gap)] md:mt-20 md:grid-cols-2 lg:grid-cols-4">
        {rest.map((r, i) => (
          <li key={r.id} className="border-t border-line pb-10 pt-6">
            <Reveal y={20} delay={(i % 4) * 0.06}>
              <figure>
                <blockquote className="text-[1.0625rem] leading-relaxed">
                  <p>{r.text[locale]}</p>
                </blockquote>
                <Attribution r={r} t={t} locale={locale} />
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </ToneSection>
  );
}
