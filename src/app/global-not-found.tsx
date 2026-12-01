import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/manrope";
import "@fontsource-variable/noto-sans-armenian";
import "./globals.css";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found | The Brunch",
  robots: { index: false, follow: true },
};

/**
 * 404 for any address that matches no page. It renders outside the language
 * layouts (the language isn't known), so it carries its own fonts and styles
 * and offers the way back in all three languages.
 */
export default function GlobalNotFound() {
  return (
    <html lang="en" data-tone="morning" data-bg-tone="morning">
      <body className="min-h-svh bg-plaster text-ink">
        <main className="px-gutter flex min-h-svh flex-col justify-between py-8">
          <Link href="/en/" aria-label="The Brunch, home" className="w-fit">
            <Logo className="h-12" />
          </Link>

          <div className="grid-b gap-y-10 py-16">
            <div className="col-span-2 lg:col-span-3">
              <h1 className="text-h1">This page doesn&apos;t exist.</h1>
              <p className="text-lead mt-6 text-muted" lang="hy">
                Այս էջը գոյություն չունի։
              </p>
              <p className="text-lead text-muted" lang="ru">
                Такой страницы нет.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button href="/en/" variant="primary" on="dark" fullOnMobile>
                  Homepage
                </Button>
                <Button href="/en/menu/" variant="secondary" on="dark" fullOnMobile>
                  Menu
                </Button>
                <Button href="/en/locations/" variant="secondary" on="dark" fullOnMobile>
                  Locations
                </Button>
              </div>
            </div>
          </div>

          <nav aria-label="Language" className="flex gap-6 text-[0.9375rem]">
            <Link href="/en/" lang="en" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
              English
            </Link>
            <Link href="/hy/" lang="hy" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
              Հայերեն
            </Link>
            <Link href="/ru/" lang="ru" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
              Русский
            </Link>
          </nav>
        </main>
      </body>
    </html>
  );
}
