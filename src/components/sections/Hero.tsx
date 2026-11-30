"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef } from "react";
import { motion, useMotionValue, useScroll, useTransform } from "motion/react";
import { useRichMotion } from "@/lib/rich-motion";
import { BrandLine } from "@/components/brand/BrandLine";
import { ToneSection } from "@/components/motion/ToneSection";
import type { Dictionary } from "@/content/dictionaries/en";

type Props = { t: Dictionary["hero"]; photo: StaticImageData; alt: string; position?: string };

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Hero: a photograph seen through an arch (the interior's arched panels).
 * On the 5-column grid the arch fills columns 4-5; on 2 columns it spans both.
 * Its position is measured from a hidden copy of the grid, so it always sits
 * on the real columns. Scrolling opens it to a full-bleed image (sticky stage,
 * native scrolling, no hijacking).
 */
/**
 * "See the menu" (primary) and "Find the nearest one" (text link), both in-page jumps for now.
 * `onPhoto`: light button and link for the frosted panel over the photo;
 * otherwise a dark button for the plain background (the still hero).
 */
function HeroActions({ t, onPhoto = false }: { t: Dictionary["hero"]; onPhoto?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <a
        href="#menu"
        className={`inline-flex min-h-12 items-center px-6 text-[0.9375rem] font-medium transition-colors duration-300 ${
          onPhoto ? "bg-plaster text-ink hover:bg-white" : "bg-ink text-plaster hover:bg-green"
        }`}
      >
        {t.menuCta}
      </a>
      <a href="#locations" className="inline-flex min-h-12 items-center text-[0.9375rem] underline decoration-1 underline-offset-[6px] hover:decoration-2">
        {t.findCta}
      </a>
    </div>
  );
}

export function Hero({ t, photo, alt, position = "50% 50%" }: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  // Large screens with a mouse open the arch on scroll; phones, tablets and
  // reduced motion get a still hero (cheap to paint, nothing to glitch).
  const rich = useRichMotion();
  const reduce = !rich;
  // Resting arch rectangle and stage size, in px.
  const W = useMotionValue(1440);
  const H = useMotionValue(900);
  const L = useMotionValue(864);
  const T = useMotionValue(144);
  const AW = useMotionValue(528);
  const AH = useMotionValue(660);

  useEffect(() => {
    const stage = stageRef.current;
    const grid = gridRef.current;
    const head = headRef.current;
    if (!stage || !grid || !head) return;
    const measure = () => {
      const s = stage.getBoundingClientRect();
      const cells = Array.from(grid.children) as HTMLElement[];
      const firstRow = cells.filter((c) => c.offsetTop === cells[0].offsetTop);
      const cols = firstRow.length;
      const from = cols >= 5 ? firstRow[3] : firstRow[0];
      const to = firstRow[cols - 1];
      const left = from.getBoundingClientRect().left - s.left;
      const width = to.getBoundingClientRect().right - s.left - left;
      const wide = cols >= 5;
      let height: number;
      let top: number;
      if (wide) {
        height = Math.min(s.height * 0.74, width * 1.5);
        top = Math.max(s.height * 0.16, (s.height - height) / 2 + s.height * 0.05);
      } else {
        // Two columns: the arch starts below the headline and actions, never over them.
        const below = head.getBoundingClientRect().bottom - s.top + 28;
        const bottomGap = s.height * 0.04;
        height = Math.max(120, Math.min(s.height - below - bottomGap, width * 1.25));
        top = s.height - bottomGap - height;
      }
      W.set(s.width);
      H.set(s.height);
      L.set(left);
      T.set(top);
      AW.set(width);
      AH.set(height);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    ro.observe(head);
    return () => ro.disconnect();
  }, [W, H, L, T, AW, AH]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const progress = useTransform(scrollYProgress, [0, 0.8], [0, 1], { clamp: true });

  const clipPath = useTransform<number, string>([progress, W, H, L, T, AW, AH], ([p, w, h, left, top, aw, ah]) => {
    const k = 1 - (reduce ? 0 : easeInOut(p));
    const r = (aw / 2) * k;
    return `inset(${top * k}px ${(w - left - aw) * k}px ${(h - top - ah) * k}px ${left * k}px round ${r}px ${r}px 0px 0px)`;
  });
  const imageScale = useTransform(progress, [0, 1], reduce ? [1, 1] : [1.14, 1]);
  const headlineY = useTransform(progress, [0, 0.45], reduce ? [0, 0] : [0, -70]);
  const headlineOpacity = useTransform(progress, [0.04, 0.4], reduce ? [1, 1] : [1, 0]);
  // The action panel arrives once the photo has opened up, and is only clickable then.
  const panelOpacity = useTransform(progress, [0.62, 0.9], [0, 1]);
  const panelY = useTransform(progress, [0.62, 0.9], reduce ? [0, 0] : [28, 0]);
  const panelEvents = useTransform(progress, (v) => (v > 0.62 ? "auto" : "none"));

  return (
    <ToneSection tone="morning" aria-labelledby="hero-title" className="relative">
      <div ref={sectionRef} className="relative h-svh rich:h-[210svh]">
        <div ref={stageRef} className="sticky top-0 h-svh overflow-hidden">
          {/* Hidden copy of the module grid, measured to place the arch. */}
          <div ref={gridRef} aria-hidden className="grid-b px-gutter pointer-events-none invisible absolute inset-x-0 top-0">
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i} className="h-px" />
            ))}
          </div>

          {/* Photograph seen through the arch */}
          <motion.div className="absolute inset-0 will-change-[clip-path]" style={{ clipPath }}>
            <motion.div className="absolute inset-0" style={{ scale: imageScale }}>
              <Image
                src={photo}
                alt={alt}
                fill
                preload
                placeholder="blur"
                sizes="100vw"
                className="object-cover"
                style={{ objectPosition: position }}
              />
            </motion.div>
          </motion.div>

          {/* Headline on columns 1-3 */}
          <motion.div
            ref={headRef}
            className="px-gutter grid-b pointer-events-none absolute inset-x-0 top-[calc(var(--header-h)+8svh)] lg:top-auto lg:bottom-[14svh]"
            style={{ y: headlineY, opacity: headlineOpacity }}
          >
            <h1 id="hero-title" className="text-display col-span-2 lg:col-span-3">
              <span className="block">{t.line1}</span>
              <span className="block">{t.line2}</span>
            </h1>
            {/* Reduced motion: the photo never opens, so the actions sit under the headline. */}
            <div className="pointer-events-auto col-span-2 mt-8 lg:col-span-3 rich:hidden">
              <HeroActions t={t} />
            </div>
          </motion.div>

          {/* Action panel over the full-bleed photo */}
          <motion.div
            style={{ opacity: panelOpacity, y: panelY, pointerEvents: panelEvents }}
            className="absolute bottom-[var(--gutter)] left-[var(--gutter)] right-[var(--gutter)] border border-white/20 bg-ink/70 p-6 text-plaster backdrop-blur-xl backdrop-saturate-150 supports-[backdrop-filter]:bg-ink/45 sm:right-auto sm:w-[26rem] md:p-8 lg:w-[32rem] lg:p-10 hidden rich:block"
          >
            <p className="text-lead">{t.places}</p>
            <div className="mt-6">
              <HeroActions t={t} onPhoto />
            </div>
          </motion.div>

          <motion.div style={{ opacity: headlineOpacity }} className="absolute left-0 top-[52%] w-[64vw] lg:top-[40%]">
            <BrandLine delay={0.4} />
          </motion.div>
        </div>
      </div>
    </ToneSection>
  );
}
