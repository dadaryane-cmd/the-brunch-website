"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ToneSection } from "@/components/motion/ToneSection";
import { SectionLabel } from "./SectionLabel";

type Item = { src: StaticImageData; title: string; note: string };
type Props = { label: string; title: string; hint: string; items: Item[] };

/** Heights cycle to give the strip an editorial, uneven skyline. */
const FRAMES = [
  "h-[min(52svh,34rem)] aspect-[4/5] self-end",
  "h-[min(38svh,25rem)] aspect-[3/4] self-start",
  "h-[min(58svh,38rem)] aspect-[3/4] self-end",
  "h-[min(44svh,29rem)] aspect-[4/5] self-center",
];

/**
 * Horizontal editorial gallery. On wide screens the strip travels sideways as
 * the page scrolls down (sticky stage, native scroll). On touch screens and
 * with reduced motion it is a plain horizontal scroller with snap points.
 */
export function Gallery({ label, title, hint, items }: Props) {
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

  return (
    <ToneSection tone="noon" aria-labelledby="gallery-title" className="relative">
      <div ref={sectionRef} style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}>
        <div className={pinned ? "sticky top-0 flex h-svh flex-col overflow-hidden" : "py-24"}>
          <div className="px-gutter flex items-end justify-between gap-6 pt-[calc(var(--header-h)+2rem)]">
            <div>
              <SectionLabel index="02" label={label} />
              <h2 id="gallery-title" className="text-h2 mt-6">
                {title}
              </h2>
            </div>
            <p className="text-label hidden text-muted sm:block">{hint} →</p>
          </div>

          <motion.div
            ref={trackRef}
            style={pinned ? { x } : undefined}
            className={
              pinned
                ? "flex min-h-0 flex-1 items-stretch gap-[7vw] px-[var(--gutter)] pb-[6svh] pt-8 pr-[24vw]"
                : "flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-5 overflow-x-auto px-[var(--gutter)] pb-4 pt-10 [scrollbar-width:none]"
            }
            tabIndex={pinned ? undefined : 0}
            role={pinned ? undefined : "region"}
            aria-label={pinned ? undefined : title}
          >
            {items.map((item, i) => (
              <figure
                key={i}
                className={`flex shrink-0 snap-start flex-col ${pinned ? FRAMES[i % FRAMES.length] : "w-[78vw] sm:w-[46vw]"}`}
              >
                <motion.div
                  className={`relative overflow-hidden ${pinned ? "min-h-0 flex-1" : "aspect-[4/5]"}`}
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
                      sizes="(min-width: 64rem) 40vw, 80vw"
                      className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-brunch)] hover:scale-[1.04]"
                    />
                  </motion.div>
                </motion.div>
                <figcaption className="mt-4 flex items-baseline gap-4">
                  <span className="font-numeral text-xl text-accent-strong">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block text-[0.9375rem] font-medium leading-snug">{item.title}</span>
                    <span className="text-label mt-1 block text-muted">{item.note}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </motion.div>
        </div>
      </div>
    </ToneSection>
  );
}
