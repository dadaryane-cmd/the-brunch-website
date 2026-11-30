"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";

export type Tone = "morning" | "noon" | "afternoon" | "evening" | "night";

type ToneSectionProps = HTMLAttributes<HTMLElement> & {
  tone: Tone;
  as?: "section" | "footer" | "div";
};

let swapTimer: number | undefined;

/**
 * Cross-fade to a tone: the background layers start fading at once
 * (data-bg-tone); text colours swap at the midpoint (data-tone), half of
 * --tone-duration later (900ms, or 200ms with reduced motion).
 */
function setTone(tone: Tone) {
  const root = document.documentElement;
  if (root.dataset.bgTone === tone) return;
  root.dataset.bgTone = tone;
  window.clearTimeout(swapTimer);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  swapTimer = window.setTimeout(() => (root.dataset.tone = tone), reduce ? 100 : 450);
}

/**
 * A block that sets the page's daylight tone (<html data-tone>) while it
 * crosses the middle of the viewport. The background cross-fades on fixed
 * layers (<ToneBackdrop>); text and lines fade with it (see globals.css).
 */
export function ToneSection({ tone, as: Tag = "section", children, ...rest }: ToneSectionProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setTone(tone);
      },
      // A thin band across the vertical centre of the viewport.
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [tone]);

  return (
    <Tag ref={ref as React.Ref<never>} data-section-tone={tone} {...rest}>
      {children}
    </Tag>
  );
}
