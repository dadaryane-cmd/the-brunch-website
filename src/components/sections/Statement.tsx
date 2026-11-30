import { ToneSection } from "@/components/motion/ToneSection";
import { LineReveal } from "@/components/motion/Reveal";
import { BrandLine } from "@/components/brand/BrandLine";
import type { Dictionary } from "@/content/dictionaries/en";

/** Each line starts on a column of the module grid: 1, 2, 1, 3… */
const STARTS = ["col-span-2 lg:col-span-5", "col-span-2 lg:col-start-2 lg:col-span-4", "col-span-2 lg:col-span-5", "col-span-2 lg:col-start-3 lg:col-span-3"];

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
          className="text-statement grid-b"
          lineClassNames={t.lines.map((_, i) => STARTS[i % STARTS.length])}
        />
      </div>
      <BrandLine className="mt-16 w-[56vw] -translate-x-[var(--gutter)] md:mt-32" tone="line" />
    </ToneSection>
  );
}
