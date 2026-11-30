"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { BrandLine } from "@/components/brand/BrandLine";
import { ToneSection } from "@/components/motion/ToneSection";
import type { Dictionary } from "@/content/dictionaries/en";

type Box = { w: number; h: number };

/** The arch window's resting rectangle inside the stage, in px. */
function archRect({ w, h }: Box) {
  if (w >= 768) {
    const width = Math.min(w * 0.33, 560);
    const height = Math.min(h * 0.74, width * 1.6);
    return { left: w * 0.6, top: Math.max(h * 0.16, (h - height) / 2 + h * 0.05), width, height };
  }
  const width = w * 0.7;
  const height = Math.min(h * 0.56, width * 1.5);
  return { left: w - width - w * 0.06, top: h - height - h * 0.05, width, height };
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

type HeroPhoto = { src: StaticImageData; alt: string; position?: string };
type Props = { t: Dictionary["hero"]; day: HeroPhoto; evening: HeroPhoto };

/**
 * Hero: a photograph seen through an arch (the interior's arched panels).
 * Scrolling opens the arch to a full-bleed image. The section is simply tall
 * with a sticky stage: native scrolling, no hijacking.
 */
export function Hero({ t, day, evening }: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const boxW = useMotionValue(1440);
  const boxH = useMotionValue(900);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      boxW.set(entry.contentRect.width);
      boxH.set(entry.contentRect.height);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [boxW, boxH]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const progress = useTransform(scrollYProgress, [0, 0.8], [0, 1], { clamp: true });

  const clipPath = useTransform<number, string>([progress, boxW, boxH], ([p, w, h]) => {
    const b: Box = { w, h };
    const a = archRect(b);
    const k = 1 - (reduce ? 0 : easeInOut(p));
    const r = (a.width / 2) * k;
    const top = a.top * k;
    const left = a.left * k;
    const right = (b.w - a.left - a.width) * k;
    const bottom = (b.h - a.top - a.height) * k;
    return `inset(${top}px ${right}px ${bottom}px ${left}px round ${r}px ${r}px 0px 0px)`;
  });
  const imageScale = useTransform(progress, [0, 1], reduce ? [1, 1] : [1.14, 1]);
  const headlineY = useTransform(progress, [0, 0.45], reduce ? [0, 0] : [0, -70]);
  const headlineOpacity = useTransform(progress, [0.04, 0.4], reduce ? [1, 1] : [1, 0]);

  return (
    <ToneSection tone="clock" aria-labelledby="hero-title" className="relative">
      <div ref={sectionRef} className="relative h-[210svh] motion-reduce:h-svh">
        <div ref={stageRef} className="sticky top-0 h-svh overflow-hidden">
          {/* Photograph seen through the arch */}
          <motion.div className="absolute inset-0 will-change-[clip-path]" style={{ clipPath }}>
            <motion.div className="absolute inset-0" style={{ scale: imageScale }}>
              {/* One photo per part of the day; CSS shows the right one (see daypart.ts).
                  Lazy loading means the hidden one is never downloaded. */}
              {[
                { photo: day, className: "daypart-day" },
                { photo: evening, className: "daypart-evening" },
              ].map(({ photo, className }) => (
                <Image
                  key={className}
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  loading="lazy"
                  fetchPriority="high"
                  placeholder="blur"
                  sizes="100vw"
                  className={`object-cover ${className}`}
                  style={{ objectPosition: photo.position ?? "50% 50%" }}
                />
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="px-gutter pointer-events-none absolute inset-x-0 top-[calc(var(--header-h)+8svh)] md:right-auto md:top-auto md:bottom-[14svh] md:whitespace-nowrap"
            style={{ y: headlineY, opacity: headlineOpacity }}
          >
            <h1 id="hero-title" className="text-display">
              <span className="block">{t.line1}</span>
              <span className="block pl-[0.6em]">{t.line2}</span>
            </h1>
          </motion.div>

          <motion.div style={{ opacity: headlineOpacity }} className="absolute left-0 top-[58%] w-[64vw] md:top-[44%]">
            <BrandLine delay={0.4} />
          </motion.div>
        </div>
      </div>
    </ToneSection>
  );
}
