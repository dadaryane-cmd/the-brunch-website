"use client";

import { motion, type HTMLMotionProps } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

type RevealProps = HTMLMotionProps<"div"> & { delay?: number; y?: number };

/** Fade-and-rise on first view. Reduced motion keeps only the fade (MotionConfig). */
export function Reveal({ delay = 0, y = 28, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

type LineRevealProps = {
  lines: React.ReactNode[];
  className?: string;
  /** Per-line classes (by index). */
  lineClassNames?: string[];
  as?: "p" | "h2" | "h1" | "div";
  stagger?: number;
  id?: string;
};

/**
 * Masked line-by-line reveal for display type. Each line slides up from
 * behind its own overflow mask.
 *
 * Display type is set tighter (line-height 0.86 to 1) than the glyphs are
 * tall: descenders (g, y, р, փ) reach 0.26em below the baseline and accented
 * capitals 1.01em above it (the font box: 1.07em). So each mask reaches 0.3em above and 0.3em below
 * its line, and negative margins take that space back: nothing is clipped and
 * the layout is the same as an unmasked line plus the old 0.08em of space.
 * The wrapper is a flex column so those margins never merge between lines or
 * with the heading's own margins (block margins would collapse).
 * The hidden position (170%) clears the taller mask for every line height used.
 */
export function LineReveal({ lines, className = "", lineClassNames = [], as = "p", stagger = 0.09, id }: LineRevealProps) {
  const Tag = motion[as];
  return (
    <Tag
      id={id}
      className={`flex flex-col ${className}`}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.4 }}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: stagger } } }}
    >
      {lines.map((line, i) => (
        <span key={i} className={`-mb-[0.22em] -mt-[0.3em] block overflow-hidden pb-[0.3em] pt-[0.3em] ${lineClassNames[i] ?? ""}`}>
          <motion.span
            className="block will-change-transform"
            variants={{ hidden: { y: "170%" }, shown: { y: "0%" } }}
            transition={{ duration: 1, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
