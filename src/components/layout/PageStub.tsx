import Link from "next/link";
import { ToneSection } from "@/components/motion/ToneSection";
import { BrandLine } from "@/components/brand/BrandLine";
import { localizedPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/content/dictionaries/en";

/** Temporary page body for routes scheduled in later phases (Menu, About, Locations, Contact). */
export function PageStub({ title, locale, t }: { title: string; locale: Locale; t: Dictionary["stub"] }) {
  return (
    <ToneSection tone="morning" className="px-gutter relative flex min-h-[80svh] flex-col justify-end pb-20 pt-[calc(var(--header-h)+6rem)]">
      <h1 className="text-h1">{title}</h1>
      <BrandLine className="mt-10 w-[60vw]" />
      <div className="mt-16 max-w-xl">
        <p className="text-h3">{t.title}</p>
        <p className="text-lead mt-4 text-muted">{t.body}</p>
        <Link href={localizedPath(locale)} className="mt-8 inline-flex min-h-11 items-center underline decoration-1 underline-offset-[6px] hover:decoration-2">
          {t.back}
        </Link>
      </div>
    </ToneSection>
  );
}
