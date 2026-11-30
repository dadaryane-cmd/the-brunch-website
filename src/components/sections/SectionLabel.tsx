type Props = { index: string; label: string; className?: string };

/** "01 — Morning": a chapter of the day. Numerals in the serif, label in the sans. */
export function SectionLabel({ index, label, className = "" }: Props) {
  return (
    <p className={`flex items-baseline gap-3 ${className}`}>
      <span className="font-numeral text-2xl leading-none text-accent-strong">{index}</span>
      <span aria-hidden className="block h-px w-8 translate-y-[-0.3em] bg-line" />
      <span className="text-label text-muted">{label}</span>
    </p>
  );
}
