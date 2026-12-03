import Image, { type StaticImageData } from "next/image";
import { ToneSection } from "@/components/motion/ToneSection";
import { LineReveal, Reveal } from "@/components/motion/Reveal";
import type { Dictionary } from "@/content/dictionaries/en";

type Props = { t: Dictionary["statement"]; photo: { src: StaticImageData; alt: string; position?: string } };

/**
 * The statement on columns 1-3, a photograph on columns 4-5, bottoms aligned.
 * Phones: the sentence, then the photo.
 */
export function Statement({ t, photo }: Props) {
  return (
    <ToneSection tone="morning" aria-labelledby="statement-title" className="px-gutter relative py-20 md:py-28">
      <div className="grid-b gap-y-12 lg:items-end">
        <div className="col-span-2 lg:col-span-3 lg:pb-4">
          <h2 id="statement-title" className="sr-only">
            {t.lines.join(" ")}
          </h2>
          {/* Phones: one flowing paragraph. Wider screens: line by line. */}
          <Reveal aria-hidden className="md:hidden">
            <p className="text-[calc(1.875rem*var(--display-scale))] font-medium leading-[1.08] tracking-[var(--heading-tracking)]">{t.lines.join(" ")}</p>
          </Reveal>
          <div aria-hidden className="hidden md:block">
            <LineReveal
              as="div"
              lines={t.lines}
              className="text-[calc(clamp(2.125rem,4.1vw,4.5rem)*var(--display-scale))] font-medium leading-[1.02] tracking-[var(--display-tracking)]"
            />
          </div>
        </div>
        <Reveal y={40} className="col-span-2 ml-auto w-3/4 lg:w-full">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image src={photo.src} alt={photo.alt} fill placeholder="blur" sizes="(min-width: 64rem) 40vw, 75vw" className="object-cover" style={{ objectPosition: photo.position }} />
          </div>
        </Reveal>
      </div>
    </ToneSection>
  );
}
