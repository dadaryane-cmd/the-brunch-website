import type { StaticImageData } from "next/image";
import { ToneSection } from "@/components/motion/ToneSection";
import { LineReveal } from "@/components/motion/Reveal";
import { BrandLine } from "@/components/brand/BrandLine";
import { ArchPhoto } from "@/components/motion/ArchPhoto";
import type { Dictionary } from "@/content/dictionaries/en";

type Props = {
  t: Dictionary["closing"];
  photo: { src: StaticImageData; alt: string; position?: string };
};

/**
 * The day ends. The page opened on daylight in an arch; it closes on the lit
 * sign in an arch, on the darkest green.
 */
export function Closing({ t, photo }: Props) {
  return (
    <ToneSection tone="night" aria-labelledby="closing-title" className="px-gutter relative overflow-hidden pb-10 pt-32 md:pt-48">
      <div className="grid-b items-end gap-y-14">
        <div className="col-span-2 lg:col-span-3">
          <h2 id="closing-title" className="sr-only">{`${t.line1} ${t.line2}`}</h2>
          <div aria-hidden>
            <LineReveal as="div" lines={[t.line1, t.line2]} className="text-h1" lineClassNames={["", "pl-[12vw] lg:pl-0"]} />
          </div>
        </div>
        <ArchPhoto
          src={photo.src}
          alt={photo.alt}
          position={photo.position}
          sizes="(min-width: 64rem) 40vw, 75vw"
          className="col-span-2 ml-auto w-3/4 lg:w-full"
        />
      </div>
      <BrandLine className="mt-16 w-[62vw] -translate-x-[var(--gutter)] md:mt-24 md:w-[58vw]" />
    </ToneSection>
  );
}
