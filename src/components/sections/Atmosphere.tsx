import type { StaticImageData } from "next/image";
import { ToneSection } from "@/components/motion/ToneSection";
import { LineReveal } from "@/components/motion/Reveal";
import { ArchPhoto } from "@/components/motion/ArchPhoto";

type Arch = { src: StaticImageData; alt: string; caption: string; position?: string };
type Props = { title: string; arches: Arch[] };

/**
 * "Inside": the title, then a wall of three equal arches across the full
 * width, like the arched panels in the rooms. Each arch is captioned with what
 * the photo shows; a description of the rooms waits for the restaurant.
 */
export function Atmosphere({ title, arches }: Props) {
  return (
    <ToneSection tone="evening" aria-labelledby="atmosphere-title" className="px-gutter relative py-20 md:py-28">
      <div className="grid-b">
        <LineReveal as="h2" id="atmosphere-title" lines={[title]} className="text-h1 col-span-2 lg:col-span-3" />
      </div>

      <div className="mt-12 grid grid-cols-3 gap-x-[var(--col-gap)] md:mt-16">
        {arches.map((a, i) => (
          <ArchPhoto
            key={i}
            src={a.src}
            alt={a.alt}
            caption={a.caption}
            position={a.position}
            aspect="aspect-[3/5] md:aspect-[5/8]"
            delay={i * 0.12}
            sizes="33vw"
          />
        ))}
      </div>
    </ToneSection>
  );
}
