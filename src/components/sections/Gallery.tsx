"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ToneSection } from "@/components/motion/ToneSection";
import { BrandLine, BRAND_SLOPE } from "@/components/brand/BrandLine";

type Item = { src: StaticImageData; title: string };
type Props = { title: string; items: Item[] };

/** Space under the track for the captions of the lowest visible block. */
const CAPTION_SPACE = "4.5rem";
/**
 * Pinned: where the strip sits. Its highest visible photo (one screen width of
 * rise above the lowest) starts 3rem under the heading; on short screens, where
 * there isn't room, it rests on the bottom edge instead.
 */
const PINNED_BOTTOM = `max(0px, calc(100svh - ${CAPTION_SPACE} - 1.25 * var(--block) - ${BRAND_SLOPE} * (100vw - 2 * var(--gutter) - var(--block)) - (var(--header-h) + 1.5rem + var(--text-h2)) - 3rem))`;

/** On the plain scroller the staircase restarts every few photos (a new flight). */
const FLIGHT = 4;

/**
 * Grid C, the 7.5° staircase. Each photo is two columns of an 8-column grid
 * wide and sits a step higher than the last, rising at the logo's angle: the
 * bottom-left corners lie on the brand line, which runs behind the photos.
 *
 * Wide screens with a mouse: as the page scrolls, the strip travels left AND
 * down along the 7.5° line, so the staircase holds still on screen while the
 * photos glide along it. The section can hold many photos without the rise
 * shrinking them; only the visible rise (one screen width × tan 7.5°) counts.
 *
 * Touch screens and reduced motion: a plain horizontal scroller, with the
 * staircase restarting every FLIGHT photos.
 */
export function Gallery({ title, items }: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [distance, setDistance] = useState(0);
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 64rem) and (hover: hover)");
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const pinned = wide && !reduce;
  const flight = pinned ? items.length : FLIGHT;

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
  // Moving down by tan(7.5°) for every pixel moved left keeps the staircase fixed on screen.
  const y = useTransform(scrollYProgress, [0, 1], [0, distance * BRAND_SLOPE]);

  // Pinned block: two of eight columns, capped so the image (4:5), the rise across
  // one screen width and the captions fit below the title.
  const blockWidth = pinned
    ? `min(calc(2 * var(--u8) + var(--col-gap)), calc((100svh - var(--header-h) - 9rem - ${CAPTION_SPACE} - ${BRAND_SLOPE} * 100vw) / 1.25))`
    : "min(62vw, 20rem)";

  const trackVars = {
    "--u8": "calc((100vw - 2 * var(--gutter) - 7 * var(--col-gap)) / 8)",
    "--block": blockWidth,
    "--pitch": "calc(var(--block) + var(--col-gap))",
    "--rise": `calc(var(--pitch) * ${BRAND_SLOPE})`,
    paddingBottom: CAPTION_SPACE,
  } as CSSProperties;

  const flights = Math.ceil(items.length / flight);

  return (
    <ToneSection tone="noon" aria-labelledby="gallery-title" className="relative">
      <div ref={sectionRef} style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}>
        <div className={pinned ? "sticky top-0 h-svh overflow-hidden" : "pb-16 pt-4"}>
          <div className={`px-gutter relative z-20 ${pinned ? "pt-[calc(var(--header-h)+1.5rem)]" : ""}`}>
            <h2 id="gallery-title" className="text-h2">
              {title}
            </h2>
          </div>

          <motion.div
            ref={trackRef}
            style={pinned ? { ...trackVars, bottom: PINNED_BOTTOM, x, y } : trackVars}
            className={
              pinned
                ? "absolute left-0 flex w-max items-end gap-[var(--col-gap)] px-[var(--gutter)]"
                : "relative flex snap-x snap-mandatory scroll-px-[var(--gutter)] items-end gap-[var(--col-gap)] overflow-x-auto px-[var(--gutter)] pt-12 [scrollbar-width:none]"
            }
            tabIndex={pinned ? undefined : 0}
            role={pinned ? undefined : "region"}
            aria-label={pinned ? undefined : title}
          >
            {/* The 7.5° line through the blocks' bottom-left corners, behind the photos (one per flight). */}
            {Array.from({ length: flights }, (_, f) => {
              const count = Math.min(flight, items.length - f * flight);
              return (
                <BrandLine
                  key={f}
                  className="absolute z-0"
                  style={{
                    left: `calc(var(--gutter) + ${f * flight} * var(--pitch))`,
                    bottom: CAPTION_SPACE,
                    width: `calc(${count - 1} * var(--pitch) + var(--block) + ${f === flights - 1 ? "var(--gutter)" : "0px"})`,
                  }}
                />
              );
            })}

            {items.map((item, i) => (
              <figure
                key={i}
                className="relative z-10 shrink-0 snap-start"
                style={{ width: "var(--block)", marginBottom: `calc(${i % flight} * var(--rise))` }}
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
                      sizes="(min-width: 64rem) 26vw, 62vw"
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
