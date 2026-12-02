import type { HTMLAttributes } from "react";

export type Tone = "morning" | "afternoon" | "evening" | "night";

type ToneSectionProps = HTMLAttributes<HTMLElement> & {
  tone: Tone;
  as?: "section" | "footer" | "div";
};

/**
 * A block in one of the daylight tones. <ToneController> reads these from the
 * page and changes the page's colours as they scroll into view.
 */
export function ToneSection({ tone, as: Tag = "section", children, ...rest }: ToneSectionProps) {
  return (
    <Tag data-section-tone={tone} {...rest}>
      {children}
    </Tag>
  );
}
