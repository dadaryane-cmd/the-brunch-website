import { ToneSection } from "@/components/motion/ToneSection";
import { LineReveal, Reveal } from "@/components/motion/Reveal";
import { BrandLine } from "@/components/brand/BrandLine";
import { SectionLabel } from "./SectionLabel";
import type { Dictionary } from "@/content/dictionaries/en";

/** Desktop indents for each statement line — a stepped, asymmetric rag. */
const INDENTS = ["md:pl-0", "md:pl-[16.666%]", "md:pl-[8.333%]", "md:pl-[33.333%]"];

export function Statement({ t }: { t: Dictionary["statement"] }) {
  return (
    <ToneSection tone="morning" aria-labelledby="statement-title" className="px-gutter relative py-28 md:py-44">
      <SectionLabel index="01" label={t.label} />

      <h2 id="statement-title" className="sr-only">
        {t.lines.join(" ")}
      </h2>
      <div aria-hidden>
        <LineReveal
          as="div"
          lines={t.lines}
          className="text-statement mt-14 md:mt-20"
          lineClassNames={t.lines.map((_, i) => `${INDENTS[i % INDENTS.length]} ${i === t.lines.length - 1 ? "text-accent" : ""}`)}
        />
      </div>

      <div className="relative mt-20 grid md:mt-28 md:grid-cols-12">
        <BrandLine className="absolute -left-[var(--gutter)] -top-6 w-[48vw]" tone="line" />
        <Reveal className="md:col-span-5 md:col-start-8">
          <p className="text-lead text-muted">{t.body}</p>
        </Reveal>
      </div>
    </ToneSection>
  );
}
