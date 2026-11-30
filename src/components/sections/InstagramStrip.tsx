import Image from "next/image";
import { ToneSection } from "@/components/motion/ToneSection";
import { Reveal } from "@/components/motion/Reveal";
import { instagramTiles, photos, social } from "@/content/site";
import type { Dictionary } from "@/content/dictionaries/en";

/**
 * Curated Instagram row. Static by design (no Meta API token, no third-party
 * widget). Tiles are chosen in content and link to the profile.
 */
/** Tiles fill columns 2-5; column 1 is left empty for rhythm. */
const PLACEMENT = ["lg:col-start-2", "lg:mt-24", "lg:mt-8", "lg:mt-36"];

export function InstagramStrip({ t }: { t: Dictionary["instagram"] }) {
  return (
    <ToneSection tone="evening" aria-labelledby="instagram-title" className="px-gutter relative pb-28 md:pb-44">
      <div className="grid-b gap-y-10 lg:items-end">
        <div className="col-span-2 lg:col-span-3">
          <h2 id="instagram-title" className="text-h2 break-all">
            <a href={social.instagram.url} target="_blank" rel="noopener noreferrer" className="hover:text-accent-strong">
              {social.instagram.handle}
            </a>
          </h2>
        </div>
        <p className="text-lead col-span-2 text-muted">{t.body}</p>
      </div>

      <ul className="grid-b mt-16 gap-y-[var(--col-gap)] md:mt-24">
        {instagramTiles.map((key, i) => (
          <li key={key} className={PLACEMENT[i]}>
            <Reveal delay={i * 0.06}>
              <a
                href={social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.cta}: ${social.instagram.handle}`}
                className="group relative block aspect-[4/5] overflow-hidden"
              >
                <Image
                  src={photos[key]}
                  alt=""
                  fill
                  placeholder="blur"
                  sizes="(min-width: 64rem) 20vw, 50vw"
                  className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-brunch)] group-hover:scale-[1.05]"
                />
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </ToneSection>
  );
}
