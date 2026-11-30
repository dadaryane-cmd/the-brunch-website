import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/noto-sans-armenian";
import "../globals.css";
import { locales, localeLabels } from "@/i18n/config";
import { getDictionary } from "@/content";
import { social } from "@/content/site";
import { siteUrl, alternatesFor } from "@/lib/seo";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { daypartScript } from "@/lib/daypart";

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
    openGraph: {
      type: "website",
      siteName: "The Brunch Cafe & Kitchen",
      locale: localeLabels[locale].ogLocale,
      title: t.meta.title,
      description: t.meta.description,
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#16443a",
  colorScheme: "light",
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { locale, t } = await getDictionary();

  return (
    // data-tone / data-daypart are set by the inline script before first paint,
    // so they can legitimately differ from the server HTML.
    <html lang={localeLabels[locale].htmlLang} data-tone="morning" data-daypart="morning" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: daypartScript }} />
      </head>
      <body className="min-h-svh">
        <MotionProvider>
          <SiteHeader locale={locale} t={t.nav} instagram={social.instagram} />
          <main id="main">{children}</main>
          <SiteFooter locale={locale} t={t} />
        </MotionProvider>
      </body>
    </html>
  );
}
