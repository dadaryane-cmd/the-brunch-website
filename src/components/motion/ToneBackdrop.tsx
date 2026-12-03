import type { Tone } from "./ToneSection";

const TONES: { tone: Tone; color: string }[] = [
  { tone: "morning", color: "var(--color-plaster)" },
  { tone: "afternoon", color: "var(--color-clay)" },
  { tone: "evening", color: "var(--color-green)" },
  { tone: "night", color: "var(--color-green-night)" },
];

/**
 * The page background for the daylight tones: one fixed full-screen layer per
 * tone; CSS fades the active one in (see .tone-layer in globals.css). Opacity
 * fades are composited, so changing tone never repaints the page.
 * `inset`: the same layers filling a parent box instead of the screen (the
 * header uses this, so its colour is always exactly the page's).
 */
export function ToneBackdrop({ inset = false }: { inset?: boolean }) {
  return (
    <div aria-hidden className={inset ? "tone-inset" : undefined}>
      {TONES.map(({ tone, color }) => (
        <div key={tone} className="tone-layer" data-for={tone} style={{ backgroundColor: color }} />
      ))}
    </div>
  );
}
