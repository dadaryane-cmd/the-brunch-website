"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { BrandLine } from "@/components/brand/BrandLine";
import { ToneSection } from "@/components/motion/ToneSection";
import { Button } from "@/components/ui/Button";
import type { Dictionary } from "@/content/dictionaries/en";

type Props = { t: Dictionary["hero"]; photo: StaticImageData; alt: string; position?: string; menuHref: string; locationsHref: string };

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** Share of the hero's scroll in which the arch opens; the panel follows after. */
const OPEN_END = 0.62;
/** Over the open photo: the headline returns first, then the panel. Keep in sync with globals.css. */
/**
 * The headline turns from dark to light while the photo opens up behind it:
 * the light copy fades in ON TOP of the solid dark one (so the letters never go
 * see-through), the dark copy is removed once covered. Keep in sync with globals.css.
 */
const SHADE_FROM = 0.18;
const SHADE_TO = 0.4;
const LIGHT_FROM = 0.22;
const LIGHT_TO = 0.36;
const INK_GONE = 0.38;
const PANEL_FROM = 0.66;
const PANEL_TO = 0.86;

/**
 * "See the menu" (primary) and "Find the nearest one" (text link), both in-page jumps for now.
 * `onPhoto`: light button and link for the frosted panel over the photo;
 * otherwise a dark button for the plain background (reduced motion).
 */
function HeroActions({ t, menuHref, locationsHref, onPhoto = false }: { t: Dictionary["hero"]; menuHref: string; locationsHref: string; onPhoto?: boolean }) {
  const on = onPhoto ? "light" : "dark";
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Button href={menuHref} variant="primary" on={on} fullOnMobile>
        {t.menuCta}
      </Button>
      <Button href={locationsHref} variant="secondary" on={on} fullOnMobile>
        {t.findCta}
      </Button>
    </div>
  );
}

/**
 * Hero: a photograph seen through an arch (the interior's arched panels).
 * On the 5-column grid the arch fills columns 4-5; on 2 columns it spans both.
 * Scrolling opens it to a full-bleed image (sticky stage, native scrolling).
 *
 * Mobile Safari: the page is drawn behind the browser's toolbars, and the
 * visible height changes as they collapse. So the stage is sized to the LARGE
 * viewport (100lvh, constant) and the photo reaches the bottom edge, while the
 * arch, headline and panel are placed within the SMALL viewport (100svh, always
 * visible). Progress is measured against that constant stage, so toolbars
 * collapsing never make the arch jump. On small screens the photo isn't also
 * scaled while it opens, clip values are whole pixels, and the frosted panel
 * only appears once the shape has stopped changing.
 */
/** CSS scroll-driven animations available (and motion allowed): the browser runs the arch. */
const SDA_QUERY = "(prefers-reduced-motion: no-preference)";
function useScrollDriven(): boolean {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(SDA_QUERY);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => CSS.supports("animation-timeline: view()") && window.matchMedia(SDA_QUERY).matches,
    () => false,
  );
}

export function Hero({ t, photo, alt, position = "50% 50%", menuHref, locationsHref }: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const svhRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // Where supported, CSS scroll-driven animations run the arch (globals.css,
  // "Hero: scroll-driven arch"); otherwise Motion drives it from scrollY.
  const sda = useScrollDriven();
  // Stage size, resting arch rectangle (px), scroll range and layout mode.
  const W = useMotionValue(1440);
  const H = useMotionValue(900);
  const L = useMotionValue(864);
  const T = useMotionValue(144);
  const AW = useMotionValue(528);
  const AH = useMotionValue(660);
  const start = useMotionValue(0);
  const range = useMotionValue(1);
  const wide = useMotionValue(1);
  const titleDy = useMotionValue(0);
  const headRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const grid = gridRef.current;
    const svh = svhRef.current;
    const head = headRef.current;
    if (!section || !stage || !grid || !svh || !head) return;
    const measure = () => {
      const s = stage.getBoundingClientRect();
      const visible = svh.offsetHeight || s.height; // always-visible height (100svh)
      const cells = Array.from(grid.children) as HTMLElement[];
      const firstRow = cells.filter((c) => c.offsetTop === cells[0].offsetTop);
      const cols = firstRow.length;
      const isWide = cols >= 5;
      const from = isWide ? firstRow[3] : firstRow[0];
      const to = firstRow[cols - 1];
      const left = from.getBoundingClientRect().left - s.left;
      const width = to.getBoundingClientRect().right - s.left - left;
      const height = isWide ? Math.min(visible * 0.74, width * 1.5) : Math.min(visible * 0.5, width * 1.2);
      const top = isWide ? Math.max(visible * 0.16, (visible - height) / 2 + visible * 0.05) : visible - height - visible * 0.05;
      W.set(s.width);
      H.set(s.height);
      L.set(Math.round(left));
      T.set(Math.round(top));
      AW.set(Math.round(width));
      AH.set(Math.round(height));
      wide.set(isWide ? 1 : 0);
      start.set(section.getBoundingClientRect().top + window.scrollY);
      // For the CSS version: the same measurements as custom properties.
      stage.style.setProperty("--arch-l", `${Math.round(left)}px`);
      stage.style.setProperty("--arch-t", `${Math.round(top)}px`);
      stage.style.setProperty("--arch-w", `${Math.round(width)}px`);
      stage.style.setProperty("--arch-h", `${Math.round(height)}px`);
      stage.style.setProperty("--stage-w", `${Math.round(s.width)}px`);
      range.set(Math.max(1, section.offsetHeight - stage.offsetHeight));
      // How far the headline travels: from where it rests to just under the header
      // (offsetTop ignores the transform the animation applies).
      const header = document.querySelector("header")?.offsetHeight ?? 0;
      const dy = Math.round(header + visible * 0.06 - head.offsetTop);
      titleDy.set(dy);
      stage.style.setProperty("--title-dy", `${dy}px`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    ro.observe(section);
    ro.observe(head);
    window.addEventListener("orientationchange", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("orientationchange", measure);
    };
  }, [W, H, L, T, AW, AH, start, range, wide, titleDy]);

  // Progress through the hero against the constant stage height, not the window height.
  const { scrollY } = useScroll();
  const raw = useTransform<number, number>([scrollY, start, range], ([y, s, r]) => clamp01((y - s) / r));
  const open = useTransform(raw, (v) => (reduce ? 0 : easeInOut(clamp01(v / OPEN_END))));

  // The arch is a hole in a frame of four background-coloured bands plus two
  // rounded corner caps, laid over a still, full-bleed photo. Opening it only
  // moves the bands outward and shrinks the caps: transforms the GPU composites,
  // so the photo is never repainted (clip-path forced a full repaint per frame,
  // which iOS Safari managed only ~10 times a second).
  const k = useTransform(open, (o) => 1 - o);
  const holeLeft = useTransform<number, number>([k, L], ([kk, l]) => l * kk);
  const holeTop = useTransform<number, number>([k, T], ([kk, t]) => t * kk);
  const holeRight = useTransform<number, number>([k, W, L, AW], ([kk, w, l, aw]) => w - (w - l - aw) * kk);
  const holeBottom = useTransform<number, number>([k, H, T, AH], ([kk, h, t, ah]) => h - (h - t - ah) * kk);
  const bandTopY = useTransform<number, number>([holeTop, H], ([t, h]) => t - h);
  const bandLeftX = useTransform<number, number>([holeLeft, W], ([l, w]) => l - w);
  const radius = useTransform(AW, (aw) => aw / 2);
  const capRightX = useTransform<number, number>([holeRight, radius, k], ([r, rad, kk]) => r - rad * kk);
  // The gentle zoom runs on wide screens only; on phones it doubled the repaint work.
  const imageScale = useTransform<number, number>([open, wide], ([o, isWide]) => (reduce || !isWide ? 1 : 1.14 - 0.14 * o));
  // One headline, always visible: it glides up with the opening arch, and a light
  // copy laid exactly over the dark one cross-fades in as the photo spreads behind it.
  const headlineY = useTransform<number, number>([open, titleDy], ([o, dy]) => (reduce ? 0 : o * dy));
  const inkOpacity = useTransform(raw, (v) => (reduce || v < INK_GONE ? 1 : 0));
  const lightOpacity = useTransform(raw, [LIGHT_FROM, LIGHT_TO], reduce ? [0, 0] : [0, 1]);
  const shadeOpacity = useTransform(raw, [SHADE_FROM, SHADE_TO], reduce ? [0, 0] : [0, 1]);
  const lineOpacity = useTransform(open, [0.04, 0.4], reduce ? [1, 1] : [1, 0]);
  // The panel arrives after the arch has finished opening, so its blur never
  // has to be recomputed over a changing shape. Clickable only once visible.
  const panelOpacity = useTransform(raw, [PANEL_FROM, PANEL_TO], [0, 1]);
  const panelY = useTransform(raw, [PANEL_FROM, PANEL_TO], reduce ? [0, 0] : [24, 0]);
  const panelEvents = useTransform(raw, (v) => (v > PANEL_FROM ? "auto" : "none"));

  return (
    <ToneSection tone="morning" aria-labelledby="hero-title" className="relative">
      <div ref={sectionRef} className={`relative h-[170lvh] motion-reduce:h-svh ${sda ? "hero-sda" : ""}`}>
        <div ref={stageRef} className="sticky top-0 h-lvh overflow-hidden motion-reduce:h-svh">
          {/* Measuring probes: the module grid (arch columns) and the always-visible height. */}
          <div ref={gridRef} aria-hidden className="grid-b px-gutter pointer-events-none invisible absolute inset-x-0 top-0">
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i} className="h-px" />
            ))}
          </div>
          <div ref={svhRef} aria-hidden className="pointer-events-none invisible absolute left-0 top-0 h-svh w-px" />

          {/* Still, full-bleed photograph */}
          <motion.div className="hero-photo absolute inset-0" style={sda ? undefined : { scale: imageScale }}>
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

          {/* Soft shade on the photo behind the headline, for legibility. It sits under the arch frame, so it only ever darkens the photo, never the plain background. */}
          <motion.div
            aria-hidden
            style={sda ? undefined : { opacity: shadeOpacity }}
            className="hero-overlay pointer-events-none absolute inset-x-0 top-0 h-[60svh] bg-gradient-to-b from-ink/60 via-ink/25 to-transparent lg:h-svh lg:bg-gradient-to-r lg:from-ink/65 lg:via-ink/30 lg:via-45% lg:to-transparent lg:to-75% motion-reduce:hidden"
          />

          {/* The arch frame: bands and corner caps in the page colour, moved by transforms only */}
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
            <motion.div className="hero-band-top absolute inset-0 bg-bg will-change-transform" style={sda ? undefined : { y: bandTopY }} />
            <motion.div className="hero-band-bottom absolute inset-0 bg-bg will-change-transform" style={sda ? undefined : { y: holeBottom }} />
            <motion.div className="hero-band-left absolute inset-0 bg-bg will-change-transform" style={sda ? undefined : { x: bandLeftX }} />
            <motion.div className="hero-band-right absolute inset-0 bg-bg will-change-transform" style={sda ? undefined : { x: holeRight }} />
            <motion.div
              className="hero-cap-left absolute left-0 top-0 origin-top-left will-change-transform"
              style={{
                ...(sda ? {} : { x: holeLeft, y: holeTop, scale: k }),
                width: radius,
                height: radius,
                background: "radial-gradient(circle at 100% 100%, transparent calc(70.71% - 1px), var(--bg) 70.71%)",
                // Overlap the bands above and to the left so no hairline seam shows.
                boxShadow: "-2px -2px 0 0 var(--bg)",
              }}
            />
            <motion.div
              className="hero-cap-right absolute left-0 top-0 origin-top-left will-change-transform"
              style={{
                ...(sda ? {} : { x: capRightX, y: holeTop, scale: k }),
                width: radius,
                height: radius,
                background: "radial-gradient(circle at 0% 100%, transparent calc(70.71% - 1px), var(--bg) 70.71%)",
                boxShadow: "2px -2px 0 0 var(--bg)",
              }}
            />
          </div>

          {/* Headline on columns 1-3. It glides up to the top as the arch opens and
              stays visible throughout; a light copy cross-fades in over the dark one. */}
          <motion.div
            ref={headRef}
            className="hero-headline px-gutter grid-b pointer-events-none absolute inset-x-0 top-[calc(var(--header-h)+env(safe-area-inset-top,0px)+8svh)] lg:top-auto lg:bottom-[calc(100lvh-86svh)]"
            style={sda ? undefined : { y: headlineY }}
          >
            <h1 id="hero-title" className="text-display relative col-span-2 lg:col-span-3">
              <motion.span className="hero-ink block" style={sda ? undefined : { opacity: inkOpacity }}>
                <span className="block">{t.line1}</span>
                <span className="block">{t.line2}</span>
              </motion.span>
              <motion.span
                aria-hidden
                className="hero-light absolute inset-0 block text-plaster motion-reduce:hidden"
                style={sda ? undefined : { opacity: lightOpacity }}
              >
                <span className="block">{t.line1}</span>
                <span className="block">{t.line2}</span>
              </motion.span>
            </h1>
            {/* Reduced motion: the photo never opens, so the actions sit under the headline. */}
            <div className="pointer-events-auto col-span-2 mt-8 hidden lg:col-span-3 motion-reduce:block">
              <HeroActions t={t} menuHref={menuHref} locationsHref={locationsHref} />
            </div>
          </motion.div>

          {/* Action panel over the full-bleed photo, kept inside the always-visible area */}
          <motion.div
            // CSS version: visibility (animated) blocks clicks until the panel appears;
            // reset pointer-events explicitly, as Motion leaves its last value on the element.
            style={sda ? { pointerEvents: "auto" } : { opacity: panelOpacity, y: panelY, pointerEvents: panelEvents }}
            className="hero-panel absolute bottom-[calc(100lvh-100svh+var(--gutter)+env(safe-area-inset-bottom,0px))] left-[var(--gutter)] right-[var(--gutter)] border border-white/20 bg-ink/70 p-6 text-plaster backdrop-blur-md backdrop-saturate-150 supports-[backdrop-filter]:bg-ink/45 sm:right-auto sm:w-[26rem] md:p-8 lg:w-[32rem] lg:p-10 lg:backdrop-blur-xl motion-reduce:hidden"
          >
            <p className="text-lead">
              {t.places.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <div className="mt-6">
              <HeroActions t={t} menuHref={menuHref} locationsHref={locationsHref} onPhoto />
            </div>
          </motion.div>

          <motion.div style={sda ? undefined : { opacity: lineOpacity }} className="hero-line absolute left-0 top-[52svh] w-[64vw] lg:top-[40svh]">
            <BrandLine delay={0.4} />
          </motion.div>
        </div>
      </div>
    </ToneSection>
  );
}
