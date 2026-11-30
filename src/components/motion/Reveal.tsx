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
 */
export function LineReveal({ lines, className = "", lineClassNames = [], as = "p", stagger = 0.09, id }: LineRevealProps) {
  const Tag = motion[as];
  return (
    <Tag
      id={id}
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.4 }}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: stagger } } }}
    >
      {lines.map((line, i) => (
        <span key={i} className={`block overflow-hidden pb-[0.08em] ${lineClassNames[i] ?? ""}`}>
          <motion.span
            className="block will-change-transform"
            variants={{ hidden: { y: "105%" }, shown: { y: "0%" } }}
            transition={{ duration: 1, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
