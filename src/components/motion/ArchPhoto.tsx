"use client";

import Image, { type StaticImageData } from "next/image";
import { motion } from "motion/react";

type Props = {
  src: StaticImageData;
  alt: string;
  position?: string;
  sizes: string;
  className?: string;
  /** Tailwind aspect class for the arch, e.g. "aspect-[5/8]". */
  aspect?: string;
  delay?: number;
  caption?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * A photograph framed by the arch (the interior's arched panels), rising into
 * view from the bottom. The wrapper is observed; the inner layer is revealed.
 */
export function ArchPhoto({ src, alt, position = "50% 50%", sizes, className = "", aspect = "aspect-[3/4]", delay = 0, caption }: Props) {
  return (
    <motion.figure className={className} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.25 }}>
      <div className={`relative overflow-hidden rounded-t-full ${aspect}`}>
      <motion.div
        className="absolute inset-0"
        variants={{
          hidden: { clipPath: "inset(100% 0% 0% 0%)" },
          shown: { clipPath: "inset(0% 0% 0% 0%)" },
        }}
        transition={{ duration: 1.3, delay, ease: EASE }}
      >
        <motion.div
          className="absolute inset-0"
          variants={{ hidden: { scale: 1.12 }, shown: { scale: 1 } }}
          transition={{ duration: 1.8, delay, ease: EASE }}
        >
          <Image src={src} alt={alt} fill placeholder="blur" sizes={sizes} className="object-cover" style={{ objectPosition: position }} />
        </motion.div>
      </motion.div>
      </div>
      {caption && <figcaption className="mt-3 text-[0.9375rem] leading-snug">{caption}</figcaption>}
    </motion.figure>
  );
}
