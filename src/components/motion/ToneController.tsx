"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type { Tone } from "./ToneSection";

/**
 * Decides the page's daylight tone from the scroll position and runs the
 * colour change (see "Daylight tones" in globals.css).
 *
 * - Switches early: when the next section's top edge reaches 2/3 down the
 *   screen, before its content is being read.
 * - Dead zone: switching back needs that edge pushed down past 81% of the
 *   screen, so small scrolls near a boundary don't flip the colour.
 * - Per change: the background cross-fades over `ms`; text, lines and accents
 *   swap once at `swap` (share of the fade), the point where text in both
 *   tones reads best on the blended background. Clay <-> green is kept fast
 *   because no swap point keeps it fully readable midway.
 */
const FORWARD_LINE = 0.66;
const BACK_LINE = 0.81;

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

    const lastAbove = (line: number) => {
      let idx = 0;
      for (let i = 0; i < sections.length; i++) if (sections[i].getBoundingClientRect().top <= line) idx = i;
      return idx;
    };

    const apply = (tone: Tone, animate: boolean) => {
      const from = root.dataset.bgTone as Tone | undefined;
      if (from === tone) {
        if (root.dataset.tone !== tone) root.dataset.tone = tone;
        return;
      }
      window.clearTimeout(swapTimer);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const step = reduce ? { ms: 200, swap: 0.5 } : (STEPS[`${from}>${tone}`] ?? DEFAULT_STEP);
      const ms = animate ? step.ms : 0;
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
      const ahead = lastAbove(vh * FORWARD_LINE);
      let next = current;
      if (current < 0) next = ahead;
      else if (ahead > current) next = ahead;
      else if (ahead < current) {
        const back = lastAbove(vh * BACK_LINE);
        if (back < current) next = back;
      }
      if (next !== current) {
        const first = current < 0;
        current = next;
        // The first decision (page load, back/forward) sets the tone without a fade.
        apply(tones[current], !first);
      }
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
