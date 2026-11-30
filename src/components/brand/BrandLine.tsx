"use client";

import { motion } from "motion/react";

/** Angle of the rule in the logo ("— The ———"), measured from the artwork. */
export const BRAND_ANGLE = -7.5;
/** tan(7.5°): vertical rise per unit of horizontal distance along the brand line. */
export const BRAND_SLOPE = 0.131652;

type BrandLineProps = {
  className?: string;
  /** Draws from the left when it scrolls into view. */
  draw?: boolean;
  delay?: number;
  tone?: "accent" | "fg" | "line";
  style?: React.CSSProperties;
};

/**
 * The 7.5° line — the site's only graphic element. Position it with `className`
 * (absolute/width); it rotates around its left edge.
 */
export function BrandLine({ className = "", draw = true, delay = 0, tone = "accent", style }: BrandLineProps) {
  const color = tone === "accent" ? "bg-accent" : tone === "fg" ? "bg-fg" : "bg-line";
  return (
    // The wrapper is observed (not the scaled line itself, which has no area at scaleX(0)).
    <motion.div
      aria-hidden
      className={`pointer-events-none h-px origin-left md:h-[1.5px] ${className}`}
      style={{ ...style, rotate: BRAND_ANGLE }}
      initial={draw ? "hidden" : false}
      whileInView="shown"
      viewport={{ once: true, amount: 0 }}
    >
      <motion.div
        className={`h-full w-full origin-left ${color}`}
        variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1 } }}
        transition={{ duration: 1.4, delay, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.div>
  );
}
