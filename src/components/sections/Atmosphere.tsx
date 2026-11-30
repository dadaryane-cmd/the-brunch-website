"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ToneSection } from "@/components/motion/ToneSection";
import { LineReveal, Reveal } from "@/components/motion/Reveal";

type Props = {
  title: string;
  body: string;
  large: { src: StaticImageData; alt: string; position?: string };
  small: { src: StaticImageData; alt: string; position?: string };
};

/** The rooms: two arches on whole columns, drifting apart slightly on scroll. */
export function Atmosphere({ title, body, large, small }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yLarge = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -60]);
  const ySmall = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [160, -140]);

  return (
    <ToneSection tone="afternoon" aria-labelledby="atmosphere-title" className="px-gutter relative overflow-hidden py-28 md:py-44">
      <div ref={ref} className="grid-b gap-y-16">
        <div className="col-span-2 lg:col-span-5">
          <LineReveal as="h2" id="atmosphere-title" lines={[title]} className="text-h1" />
        </div>

        <motion.figure style={{ y: yLarge }} className="relative col-span-2 lg:col-span-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full">
            <Image src={large.src} alt={large.alt} fill placeholder="blur" sizes="(min-width: 64rem) 40vw, 100vw" className="object-cover" style={{ objectPosition: large.position }} />
          </div>
        </motion.figure>

        <div className="col-span-2 flex flex-col justify-between gap-16 lg:col-span-2 lg:col-start-4">
          <Reveal>
            <p className="text-lead">{body}</p>
          </Reveal>
          <motion.figure style={{ y: ySmall }} className="relative ml-auto w-1/2 lg:w-[calc(50%-var(--col-gap)/2)]">
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-full">
              <Image src={small.src} alt={small.alt} fill placeholder="blur" sizes="(min-width: 64rem) 20vw, 50vw" className="object-cover" style={{ objectPosition: small.position }} />
            </div>
          </motion.figure>
        </div>
      </div>
    </ToneSection>
  );
}
