import type { Tone } from "./ToneSection";

const TONES: { tone: Tone; color: string }[] = [
  { tone: "morning", color: "var(--color-plaster)" },
  { tone: "noon", color: "var(--color-plaster-bright)" },
  { tone: "afternoon", color: "var(--color-clay)" },
  { tone: "evening", color: "var(--color-green)" },
  { tone: "night", color: "var(--color-green-night)" },
];

/**
 * The page background for the daylight tones: one fixed full-screen layer per
 * tone; CSS fades the active one in (see .tone-layer in globals.css). Opacity
 * fades are composited, so changing tone never repaints the page.
 */
export function ToneBackdrop() {
  return (
    <div aria-hidden>
      {TONES.map(({ tone, color }) => (
        <div key={tone} className="tone-layer" data-for={tone} style={{ backgroundColor: color }} />
      ))}
    </div>
  );
}
