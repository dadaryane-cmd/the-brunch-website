"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ToneSection } from "@/components/motion/ToneSection";
import { Reveal } from "@/components/motion/Reveal";

type Item = { category: string; name: string; description: string; src: StaticImageData };
type Props = { title: string; cta: string; href: string; items: Item[] };

/**
 * Menu preview as a typographic index. On hover devices a photograph follows
 * the pointer, tilted at the brand angle; keyboard focus places it beside the
 * focused row. Touch screens show a small inline photo on each row instead.
 */
export function MenuIndex({ title, cta, href, items }: Props) {
  const listRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 24, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 180, damping: 24, mass: 0.6 });

  const onPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !listRef.current) return;
    const r = listRef.current.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  const onFocusRow = (i: number, el: HTMLElement) => {
    if (!listRef.current) return;
    const r = listRef.current.getBoundingClientRect();
    const row = el.getBoundingClientRect();
    x.jump(row.right - r.left - 180);
    y.jump(row.top - r.top + row.height / 2);
    setActive(i);
  };

  return (
    <ToneSection tone="noon" aria-labelledby="menu-title" className="px-gutter relative py-28 md:py-40">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <Reveal>
              <h2 id="menu-title" className="text-h1">
                {title}
              </h2>
            </Reveal>
            <Link
              href={href}
              className="mt-8 inline-flex min-h-11 items-center underline decoration-1 underline-offset-[6px] hover:decoration-2"
            >
              {cta}
            </Link>
          </div>
        </div>

        <div className="relative lg:col-span-8">
          <ul
            ref={listRef}
            onPointerMove={onPointerMove}
            onPointerLeave={() => setActive(null)}
            className="relative border-b border-line"
          >
            {items.map((item, i) => (
              <li key={i} className="border-t border-line">
                <Link
                  href={href}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  onFocus={(e) => onFocusRow(i, e.currentTarget)}
                  onBlur={() => setActive(null)}
                  className={`grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-7 transition-opacity duration-500 md:grid-cols-[9rem_1fr] md:py-9 ${
                    active !== null && active !== i ? "md:opacity-35" : ""
                  }`}
                >
                  <span className="order-2 col-span-2 text-sm text-muted md:order-none md:col-span-1">{item.category}</span>
                  <span className="min-w-0">
                    <span className="text-h3 block">{item.name}</span>
                    <span className="mt-2 block text-[0.9375rem] text-muted">{item.description}</span>
                  </span>
                  {/* Inline photo for touch screens */}
                  <span className="relative hidden aspect-[4/5] w-16 -rotate-[7.5deg] overflow-hidden [@media(hover:none)]:block md:hidden">
                    <Image src={item.src} alt="" fill sizes="64px" className="object-cover" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Floating photograph (hover devices + keyboard focus) */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 z-10 hidden w-[clamp(12rem,20vw,19rem)] [@media(hover:hover)]:block"
            style={{ x: sx, y: sy, translateX: "-50%", translateY: "-55%", rotate: -7.5 }}
            initial={false}
            animate={{ opacity: active === null ? 0 : 1, scale: active === null ? 0.92 : 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              {items.map((item, i) => (
                <Image
                  key={i}
                  src={item.src}
                  alt=""
                  fill
                  sizes="20vw"
                  className={`object-cover transition-opacity duration-300 ${active === i ? "opacity-100" : "opacity-0"}`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </ToneSection>
  );
}
