import type { Metadata } from "next";
import { getDictionary } from "@/content";
import { alternatesFor } from "@/lib/seo";
import { PageStub } from "@/components/layout/PageStub";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getDictionary();
  return { title: t.nav.locations, alternates: alternatesFor(locale, "/locations") };
}

export default async function Page() {
  const { locale, t } = await getDictionary();
  return <PageStub title={t.nav.locations} locale={locale} t={t.stub} />;
}
