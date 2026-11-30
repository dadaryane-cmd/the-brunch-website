"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";

export type Tone = "morning" | "noon" | "afternoon" | "evening" | "night";

type ToneSectionProps = HTMLAttributes<HTMLElement> & {
  tone: Tone;
  as?: "section" | "footer" | "div";
};

/**
 * A block in one of the daylight tones. Its own background and text colours
 * come from CSS ([data-section-tone]); see <ToneBands> for the soft hand-offs
 * between tones. While the block is under the header, it also sets
 * <html data-tone> so the header takes the same colours.
 */
export function ToneSection({ tone, as: Tag = "section", children, ...rest }: ToneSectionProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) document.documentElement.dataset.tone = tone;
        }
      },
      // A thin band at the top of the viewport, where the header sits.
      { rootMargin: "0px 0px -97% 0px", threshold: 0 },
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
