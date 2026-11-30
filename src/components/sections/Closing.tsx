import { ToneSection } from "@/components/motion/ToneSection";
import { LineReveal } from "@/components/motion/Reveal";
import { BrandLine } from "@/components/brand/BrandLine";
import type { Dictionary } from "@/content/dictionaries/en";

/** The day ends: one sentence, set as large as the hero, on the darkest green. */
export function Closing({ t }: { t: Dictionary["closing"] }) {
  return (
    <ToneSection tone="night" aria-labelledby="closing-title" className="px-gutter relative overflow-hidden pb-10 pt-40 md:pt-60">
      <h2 id="closing-title" className="sr-only">{`${t.line1} ${t.line2}`}</h2>
      <div aria-hidden>
        <LineReveal
          as="div"
          lines={[t.line1, <span key="em" className="em-accent">{t.line2}</span>]}
          className="text-display"
          lineClassNames={["", "pl-[12vw]"]}
        />
      </div>
      <BrandLine className="mt-16 w-[110vw] -translate-x-[var(--gutter)] md:mt-24" />
    </ToneSection>
  );
}
