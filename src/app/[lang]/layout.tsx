import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/noto-sans-armenian";
import "../globals.css";
import { locales, localeLabels } from "@/i18n/config";
import { getDictionary } from "@/content";
import { social } from "@/content/site";
import { siteUrl, alternatesFor, socialFor } from "@/lib/seo";
import { isProposal } from "@/lib/proposal";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ToneBackdrop } from "@/components/motion/ToneBackdrop";
import { ToneController } from "@/components/motion/ToneController";

// Only the three languages exist; anything else is a 404 (required for static export).
export const dynamicParams = false;

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getDictionary();
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t.meta.title, template: `%s | The Brunch` },
    description: t.meta.description,
    alternates: alternatesFor(locale, "/"),
    // Pages inherit this. Proposal builds stay out of search results.
    ...(isProposal && { robots: { index: false, follow: false } }),
    ...socialFor(locale, "home", t.meta.title, t.meta.description),
  };
}

export const viewport: Viewport = {
  themeColor: "#16443a",
  colorScheme: "light",
  // Let the page run under Safari's status bar and bottom bar (edge to edge);
  // fixed elements keep clear of them with env(safe-area-inset-*).
  viewportFit: "cover",
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { locale, t } = await getDictionary();

  return (
    <html lang={localeLabels[locale].htmlLang} data-tone="morning" data-bg-tone="morning">
      <body className="min-h-svh">
        <ToneBackdrop />
        <ToneController />
        <MotionProvider>
          <SiteHeader locale={locale} t={t.nav} instagram={social.instagram} />
          <main id="main">{children}</main>
          <SiteFooter locale={locale} t={t} />
        </MotionProvider>
      </body>
    </html>
  );
}
