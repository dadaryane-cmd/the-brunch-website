"use client";

import Image, { type StaticImageData } from "next/image";
import { motion } from "motion/react";

type Props = { src: StaticImageData; alt: string; position?: string };

/**
 * A full-width photograph between sections. It settles from a slight zoom as it
 * comes into view (a transform only, so it stays light on phones).
 */
export function PhotoBand({ src, alt, position = "50% 50%" }: Props) {
  return (
    <figure className="relative h-[56svh] overflow-hidden md:h-[78svh]">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image src={src} alt={alt} fill placeholder="blur" sizes="100vw" className="object-cover" style={{ objectPosition: position }} />
      </motion.div>
    </figure>
  );
}
