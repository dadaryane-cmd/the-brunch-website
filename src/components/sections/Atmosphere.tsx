import type { StaticImageData } from "next/image";
import { ToneSection } from "@/components/motion/ToneSection";
import { LineReveal, Reveal } from "@/components/motion/Reveal";
import { ArchPhoto } from "@/components/motion/ArchPhoto";

type Arch = { src: StaticImageData; alt: string; caption: string; position?: string };
type Props = { title: string; body: string; arches: Arch[] };

/**
 * "Inside": a wall of equal arches, like the arched panels in the rooms.
 * Text on columns 1-2, aligned to the bottom of the arches on columns 3-5.
 * Phones: text first, then the three arches in one row.
 */
export function Atmosphere({ title, body, arches }: Props) {
  return (
    <ToneSection tone="afternoon" aria-labelledby="atmosphere-title" className="px-gutter relative py-28 md:py-40">
      <div className="grid-b gap-y-12 lg:items-end">
        <div className="col-span-2 lg:pb-12">
          <LineReveal as="h2" id="atmosphere-title" lines={[title]} className="text-h1" />
          <Reveal delay={0.1}>
            <p className="text-lead mt-6 max-w-[26ch] lg:mt-8">{body}</p>
          </Reveal>
        </div>

        <div className="col-span-2 grid grid-cols-3 gap-x-[var(--col-gap)] lg:col-span-3">
          {arches.map((a, i) => (
            <ArchPhoto
              key={i}
              src={a.src}
              alt={a.alt}
              caption={a.caption}
              position={a.position}
              aspect="aspect-[5/8]"
              delay={i * 0.12}
              sizes="(min-width: 64rem) 20vw, 30vw"
            />
          ))}
        </div>
      </div>
    </ToneSection>
  );
}
