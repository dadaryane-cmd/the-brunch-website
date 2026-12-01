import type { StaticImageData } from "next/image";
import { ToneSection } from "@/components/motion/ToneSection";
import { LineReveal, Reveal } from "@/components/motion/Reveal";
import { ArchPhoto } from "@/components/motion/ArchPhoto";
import { BrandLine } from "@/components/brand/BrandLine";

type Props = {
  id: string;
  title: string;
  lead?: string;
  photo?: { src: StaticImageData; alt?: string; position?: string };
};

/**
 * The top of an inner page, on the module grid: a large title (and an optional
 * plain lead sentence) on columns 1-3, a photo in an arch on columns 4-5, and
 * the 7.5° line below.
 */
export function PageIntro({ id, title, lead, photo }: Props) {
  return (
    <ToneSection
      tone="morning"
      aria-labelledby={id}
      className="px-gutter relative pb-16 pt-[calc(var(--header-h)+env(safe-area-inset-top,0px)+3rem)] md:pb-24 md:pt-[calc(var(--header-h)+5rem)]"
    >
      <div className="grid-b items-end gap-y-10">
        <div className="col-span-2 lg:col-span-3">
          <LineReveal as="h1" id={id} lines={[title]} className="text-display" />
          {lead && (
            <Reveal delay={0.15}>
              <p className="text-lead mt-8 max-w-[34ch] text-muted">{lead}</p>
            </Reveal>
          )}
        </div>
        {photo && (
          <ArchPhoto
            src={photo.src}
            alt={photo.alt ?? ""}
            position={photo.position}
            sizes="(min-width: 64rem) 40vw, 60vw"
            aspect="aspect-[4/5]"
            className="col-span-2 ml-auto w-3/5 lg:w-full"
          />
        )}
      </div>
      <BrandLine className="mt-14 w-[56vw] -translate-x-[var(--gutter)] md:mt-20" />
    </ToneSection>
  );
}
