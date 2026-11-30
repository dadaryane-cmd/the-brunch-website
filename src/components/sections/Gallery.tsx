"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ToneSection } from "@/components/motion/ToneSection";
import { BrandLine, BRAND_SLOPE } from "@/components/brand/BrandLine";

type Item = { src: StaticImageData; title: string };
type Props = { title: string; items: Item[] };

/** Space under the track for the captions of the lowest block. */
const CAPTION_SPACE = "4.5rem";

/**
 * Grid C, the 7.5° staircase. Each photo is two columns of an 8-column grid
 * wide, and each one sits a step higher than the last, rising at the logo's
 * angle: their bottom-left corners sit on the brand line, which runs behind
 * them. Everything derives from --col-gap, so the corners stay on the line.
 *
 * Wide screens with a mouse: the strip travels sideways as the page scrolls
 * (sticky stage, native scroll), and blocks are capped by height so the whole
 * staircase fits on short laptop screens. Touch screens and reduced motion: a
 * plain horizontal scroller with the same staircase.
 */
export function Gallery({ title, items }: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [distance, setDistance] = useState(0);
  const [wide, setWide] = useState(false);
  const steps = Math.max(items.length - 1, 0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 64rem) and (hover: hover)");
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const pinned = wide && !reduce;

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !pinned) return;
    const measure = () => setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pinned]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  // Block width: two of eight columns when pinned, capped so image (4:5), total
  // rise and captions fit the stage height; a fixed phone-friendly width otherwise.
  const blockWidth = pinned
    ? `min(calc(2 * var(--u8) + var(--col-gap)), calc((100svh - var(--header-h) - 11rem - ${CAPTION_SPACE} - ${steps * BRAND_SLOPE} * var(--col-gap)) / ${1.25 + steps * BRAND_SLOPE}))`
    : "min(62vw, 20rem)";

  const trackVars = {
    "--u8": "calc((100vw - 2 * var(--gutter) - 7 * var(--col-gap)) / 8)",
    "--block": blockWidth,
    "--pitch": "calc(var(--block) + var(--col-gap))",
    "--rise": `calc(var(--pitch) * ${BRAND_SLOPE})`,
    paddingBottom: CAPTION_SPACE,
  } as CSSProperties;

  return (
    <ToneSection tone="noon" aria-labelledby="gallery-title" className="relative">
      <div ref={sectionRef} style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}>
        <div className={pinned ? "sticky top-0 flex h-svh flex-col overflow-hidden" : "pb-16 pt-4"}>
          <div className={`px-gutter ${pinned ? "pt-[calc(var(--header-h)+2rem)]" : ""}`}>
            <h2 id="gallery-title" className="text-h2">
              {title}
            </h2>
          </div>

          <motion.div
            ref={trackRef}
            style={pinned ? { ...trackVars, x } : trackVars}
            className={
              pinned
                ? "relative mt-auto flex shrink-0 items-end gap-[var(--col-gap)] px-[var(--gutter)] pt-8"
                : "relative flex snap-x snap-mandatory scroll-px-[var(--gutter)] items-end gap-[var(--col-gap)] overflow-x-auto px-[var(--gutter)] pt-12 [scrollbar-width:none]"
            }
            tabIndex={pinned ? undefined : 0}
            role={pinned ? undefined : "region"}
            aria-label={pinned ? undefined : title}
          >
            {/* The 7.5° line through the blocks' bottom-left corners, behind the photos. */}
            <BrandLine
              className="absolute left-[var(--gutter)] z-0"
              style={{ bottom: CAPTION_SPACE, width: `calc(${steps} * var(--pitch) + var(--block) + var(--gutter))` }}
            />

            {items.map((item, i) => (
              <figure
                key={i}
                className="relative z-10 shrink-0 snap-start"
                style={{ width: "var(--block)", marginBottom: `calc(${i} * var(--rise))` }}
              >
                <motion.div
                  className="relative aspect-[4/5] overflow-hidden"
                  initial="hidden"
                  whileInView="shown"
                  viewport={{ once: true, amount: 0.2 }}
                >
                  <motion.div
                    className="absolute inset-0"
                    variants={{ hidden: { clipPath: "inset(100% 0% 0% 0%)" }, shown: { clipPath: "inset(0% 0% 0% 0%)" } }}
                    transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      placeholder="blur"
                      sizes="(min-width: 64rem) 24vw, 62vw"
                      className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-brunch)] hover:scale-[1.04]"
                    />
                  </motion.div>
                </motion.div>
                {/* Hangs below the photo so the photo's bottom edge stays on the line. */}
                <figcaption className="absolute left-0 right-0 top-full mt-3 text-[0.9375rem] leading-snug text-muted">
                  {item.title}
                </figcaption>
              </figure>
            ))}
          </motion.div>
        </div>
      </div>
    </ToneSection>
  );
}
