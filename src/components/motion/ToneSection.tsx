"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";

export type Tone = "morning" | "noon" | "afternoon" | "evening" | "night";

type ToneSectionProps = HTMLAttributes<HTMLElement> & {
  /** "clock" uses the current time of day in Yerevan (see src/lib/daypart.ts). */
  tone: Tone | "clock";
  as?: "section" | "footer" | "div";
};

/**
 * A block that sets the page's daylight tone (<html data-tone>) while it
 * crosses the middle of the viewport. Colour changes are CSS transitions on
 * <body>, so there's no scroll listener and nothing to hijack.
 */
export function ToneSection({ tone, as: Tag = "section", children, ...rest }: ToneSectionProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const root = document.documentElement;
          root.dataset.tone = tone === "clock" ? root.dataset.clockTone || "morning" : tone;
        }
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
