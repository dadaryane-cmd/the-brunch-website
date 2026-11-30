import { ToneSection } from "@/components/motion/ToneSection";
import { LineReveal } from "@/components/motion/Reveal";
import { BrandLine } from "@/components/brand/BrandLine";
import type { Dictionary } from "@/content/dictionaries/en";

/** Desktop indents for each statement line: a stepped, asymmetric rag. */
const INDENTS = ["md:pl-0", "md:pl-[16.666%]", "md:pl-[8.333%]", "md:pl-[33.333%]"];

export function Statement({ t }: { t: Dictionary["statement"] }) {
  return (
    <ToneSection tone="morning" aria-labelledby="statement-title" className="px-gutter relative py-24 md:py-52">
      <h2 id="statement-title" className="sr-only">
        {t.lines.join(" ")}
      </h2>
      <div aria-hidden>
        <LineReveal
          as="div"
          lines={t.lines}
          className="text-statement"
          lineClassNames={t.lines.map((_, i) => INDENTS[i % INDENTS.length])}
        />
      </div>
      <BrandLine className="mt-16 w-[56vw] -translate-x-[var(--gutter)] md:mt-32" tone="line" />
    </ToneSection>
  );
}
