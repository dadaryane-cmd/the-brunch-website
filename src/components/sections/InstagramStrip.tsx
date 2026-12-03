import Image from "next/image";
import { ToneSection } from "@/components/motion/ToneSection";
import { Reveal } from "@/components/motion/Reveal";
import { instagramTiles, photos, social } from "@/content/site";
import type { Dictionary } from "@/content/dictionaries/en";

/**
 * Curated Instagram grid: six large tiles (two rows of three on wide screens,
 * three rows of two on phones), the middle column set slightly lower.
 * Static by design (no Meta API token, no third-party widget).
 */
export function InstagramStrip({ t }: { t: Dictionary["instagram"] }) {
  return (
    <ToneSection tone="evening" aria-labelledby="instagram-title" className="px-gutter relative pb-20 md:pb-28">
      <div className="grid-b gap-y-6 lg:items-end">
        <div className="col-span-2 lg:col-span-3">
          <h2 id="instagram-title" className="text-h2 break-all">
            <a href={social.instagram.url} target="_blank" rel="noopener noreferrer" className="hover:text-accent-strong">
              {social.instagram.handle}
            </a>
          </h2>
        </div>
        <p className="text-lead col-span-2 text-muted">{t.body}</p>
      </div>

      <ul className="mt-12 grid grid-cols-2 gap-[var(--col-gap)] md:mt-16 lg:grid-cols-3">
        {instagramTiles.map((key, i) => (
          <li key={key} className={i % 3 === 1 ? "lg:translate-y-16" : ""}>
            <Reveal delay={(i % 3) * 0.06}>
              <a
                href={social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.cta}: ${social.instagram.handle}`}
                className="group relative block aspect-square overflow-hidden"
              >
                <Image
                  src={photos[key]}
                  alt=""
                  fill
                  placeholder="blur"
                  sizes="(min-width: 64rem) 33vw, 50vw"
                  className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-brunch)] group-hover:scale-[1.05]"
                />
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
      {/* Room for the lowered middle column */}
      <div aria-hidden className="hidden h-16 lg:block" />
    </ToneSection>
  );
}
