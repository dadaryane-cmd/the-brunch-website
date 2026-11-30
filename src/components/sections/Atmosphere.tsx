"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ToneSection } from "@/components/motion/ToneSection";
import { LineReveal, Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "./SectionLabel";

type Props = {
  label: string;
  title: string;
  body: string;
  large: { src: StaticImageData; alt: string };
  small: { src: StaticImageData; alt: string };
};

/** The rooms. Two portraits at different depths drift apart slightly on scroll. */
export function Atmosphere({ label, title, body, large, small }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yLarge = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -60]);
  const ySmall = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [160, -140]);

  return (
    <ToneSection tone="afternoon" aria-labelledby="atmosphere-title" className="px-gutter relative overflow-hidden py-28 md:py-44">
      <div ref={ref} className="grid gap-y-16 md:grid-cols-12 md:gap-x-8">
        <div className="md:col-span-12">
          <SectionLabel index="04" label={label} />
          <LineReveal as="h2" lines={[title]} className="text-h1 mt-8 max-w-[16ch]" />
        </div>

        <motion.figure style={{ y: yLarge }} className="relative md:col-span-6 md:col-start-1">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image src={large.src} alt={large.alt} fill placeholder="blur" sizes="(min-width: 48rem) 50vw, 100vw" className="object-cover" />
          </div>
        </motion.figure>

        <div className="flex flex-col justify-between gap-16 md:col-span-4 md:col-start-9">
          <Reveal>
            <p className="text-lead">{body}</p>
          </Reveal>
          <motion.figure style={{ y: ySmall }} className="relative ml-[18%] md:ml-0">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image src={small.src} alt={small.alt} fill placeholder="blur" sizes="(min-width: 48rem) 34vw, 80vw" className="object-cover object-[50%_75%]" />
            </div>
          </motion.figure>
        </div>
      </div>
    </ToneSection>
  );
}
