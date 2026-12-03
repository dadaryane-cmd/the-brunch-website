"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type { Tone } from "./ToneSection";

/**
 * Decides the page's daylight tone from the scroll position and runs the
 * colour change (see "Daylight tones" in globals.css).
 *
 * - Switches early in both directions: scrolling down, when the next section's
 *   top edge reaches 2/3 down the screen; scrolling up, when the previous
 *   section fills the top third. The colour is in place before you read.
 * - No flicker: reversing direction needs 15% of a screen of travel since the
 *   last switch, so small scrolls near a boundary don't flip the colour.
 * - Fast scrolls get a shorter fade, so the colour keeps up.
 * - Per change: the background cross-fades over `ms`; text, lines and accents
 *   swap once at `swap` (share of the fade), the point where text in both
 *   tones reads best on the blended background. Clay <-> green is kept fast
 *   because no swap point keeps it fully readable midway.
 */
const DOWN_LINE = 0.66;
const UP_LINE = 0.34;
const REVERSE_DISTANCE = 0.15;
/** px per ms above which a scroll counts as fast (fade halved). */
const FAST_SCROLL = 2.5;

type Step = { ms: number; swap: number };
const STEPS: Record<string, Step> = {
  "morning>afternoon": { ms: 600, swap: 0.26 },
  "afternoon>morning": { ms: 600, swap: 0.95 },
  "afternoon>evening": { ms: 450, swap: 0.3 },
  "evening>afternoon": { ms: 450, swap: 0.5 },
  "evening>night": { ms: 700, swap: 0.5 },
  "night>evening": { ms: 700, swap: 0.5 },
};
const DEFAULT_STEP: Step = { ms: 600, swap: 0.4 };

export function ToneController() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-section-tone]"));
    if (!sections.length) return;
    const tones = sections.map((s) => s.dataset.sectionTone as Tone);
    let current = -1;
    let swapTimer: number | undefined;
    let frame = 0;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let switchY = window.scrollY;
    let switchDir: 1 | -1 = 1;

    const lastAbove = (line: number) => {
      let idx = 0;
      for (let i = 0; i < sections.length; i++) if (sections[i].getBoundingClientRect().top <= line) idx = i;
      return idx;
    };

    const apply = (tone: Tone, animate: boolean, fast = false) => {
      const from = root.dataset.bgTone as Tone | undefined;
      if (from === tone) {
        if (root.dataset.tone !== tone) root.dataset.tone = tone;
        return;
      }
      window.clearTimeout(swapTimer);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const step = reduce ? { ms: 200, swap: 0.5 } : (STEPS[`${from}>${tone}`] ?? DEFAULT_STEP);
      const ms = animate ? (fast ? Math.round(step.ms / 2) : step.ms) : 0;
      const swapAt = Math.round(ms * step.swap);
      root.style.setProperty("--tone-duration", `${ms}ms`);
      root.style.setProperty("--tone-header-duration", `${ms - swapAt}ms`);
      root.dataset.bgTone = tone;
      if (swapAt <= 0) root.dataset.tone = tone;
      else swapTimer = window.setTimeout(() => (root.dataset.tone = tone), swapAt);
    };

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const y = window.scrollY;
      const now = performance.now();
      const speed = Math.abs(y - lastY) / Math.max(1, now - lastT);
      const dir: 1 | -1 = y > lastY ? 1 : y < lastY ? -1 : switchDir;
      lastY = y;
      lastT = now;

      let next = current;
      if (current < 0) next = lastAbove(vh * DOWN_LINE);
      else if (dir === 1) next = Math.max(current, lastAbove(vh * DOWN_LINE));
      else next = Math.min(current, lastAbove(vh * UP_LINE));
      if (next === current) return;

      const first = current < 0;
      // Reversing right after a switch needs some travel (no flicker at a boundary).
      if (!first && dir !== switchDir && Math.abs(y - switchY) < vh * REVERSE_DISTANCE) return;
      current = next;
      switchY = y;
      switchDir = dir;
      // The first decision (page load, back/forward) sets the tone without a fade.
      apply(tones[current], !first, speed > FAST_SCROLL);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(swapTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return null;
}
