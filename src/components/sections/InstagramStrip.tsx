import Image from "next/image";
import { ToneSection } from "@/components/motion/ToneSection";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "./SectionLabel";
import { photos, social, type PhotoKey } from "@/content/site";
import type { Dictionary } from "@/content/dictionaries/en";

/**
 * Curated Instagram row. Static by design (no Meta API token, no third-party
 * widget): tiles are chosen in content and link to the profile.
 */
const TILES: PhotoKey[] = ["strawberryTart", "interiorWindow", "saladRose", "interiorArches"];
const OFFSETS = ["md:mt-0", "md:mt-24", "md:mt-8", "md:mt-36"];

export function InstagramStrip({ t }: { t: Dictionary["instagram"] }) {
  return (
    <ToneSection tone="evening" aria-labelledby="instagram-title" className="px-gutter relative pb-28 md:pb-44">
      <div className="grid gap-10 md:grid-cols-12 md:items-end md:gap-8">
        <div className="md:col-span-7">
          <SectionLabel index="06" label={t.label} />
          <h2 id="instagram-title" className="mt-8">
            <span className="text-h3 block text-muted">{t.title}</span>
            <a
              href={social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-numeral mt-2 block break-all text-[clamp(2.5rem,7vw,7rem)] leading-none text-fg italic underline decoration-accent decoration-1 underline-offset-[0.12em] hover:text-accent-strong"
            >
              {social.instagram.handle}
            </a>
          </h2>
        </div>
        <p className="text-lead text-muted md:col-span-4 md:col-start-9">{t.body}</p>
      </div>

      <ul className="mt-16 grid grid-cols-2 gap-3 md:mt-24 md:grid-cols-4 md:gap-6">
        {TILES.map((key, i) => (
          <li key={key} className={OFFSETS[i]}>
            <Reveal delay={i * 0.06}>
              <a
                href={social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.cta} — ${social.instagram.handle}`}
                className="group relative block aspect-[4/5] overflow-hidden"
              >
                <Image
                  src={photos[key]}
                  alt=""
                  fill
                  placeholder="blur"
                  sizes="(min-width: 48rem) 25vw, 50vw"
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
