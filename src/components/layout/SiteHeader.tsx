"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Logo } from "@/components/brand/Logo";
import { ToneBackdrop } from "@/components/motion/ToneBackdrop";
import { LanguageSwitch } from "./LanguageSwitch";
import { localizedPath, stripLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/content/dictionaries/en";

type Props = {
  locale: Locale;
  t: Dictionary["nav"];
  instagram: { url: string; handle: string };
};

const EASE = [0.22, 1, 0.36, 1] as const;

export function SiteHeader({ locale, t, instagram }: Props) {
  const pathname = usePathname() ?? "/";
  const route = stripLocale(pathname);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const openerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const links = [
    { href: "/menu", label: t.menu },
    { href: "/about", label: t.about },
    { href: "/locations", label: t.locations },
    { href: "/contact", label: t.contact },
  ];

  // Hide on scroll down, reveal on scroll up. Each change needs a run of travel in
  // one direction: iOS momentum scrolling, the rubber band at the page's ends and
  // Safari's collapsing toolbar all make small back-and-forth jumps, which used to
  // flip the header mid-slide and leave it half off the screen.
  const { scrollY } = useScroll();
  const anchor = useRef(0);
  const hiddenRef = useRef(false);
  useMotionValueEvent(scrollY, "change", (raw) => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const y = Math.min(Math.max(raw, 0), Math.max(max, 0));
    let next = hiddenRef.current;
    if (y <= 240) {
      next = false;
      anchor.current = y;
    } else if (hiddenRef.current) {
      if (y > anchor.current) anchor.current = y;
      else if (anchor.current - y > 32) {
        next = false;
        anchor.current = y;
      }
    } else {
      if (y < anchor.current) anchor.current = y;
      else if (y - anchor.current > 56) {
        next = true;
        anchor.current = y;
      }
    }
    if (next !== hiddenRef.current) {
      hiddenRef.current = next;
      setHidden(next);
    }
  });

  // Lets sticky bars below the header (e.g. the menu's category bar) move up with it.
  useEffect(() => {
    const root = document.documentElement;
    if (hidden && !open) root.dataset.headerHidden = "";
    else delete root.dataset.headerHidden;
  }, [hidden, open]);

  const close = useCallback(() => {
    setOpen(false);
    openerRef.current?.focus();
  }, []);

  // Close the overlay when the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <>
      {/* Invisible until focused. Moving it above the screen isn't enough: iOS 26
          Safari shows the page behind its floating address bar, above the viewport. */}
      <a
        href="#main"
        className="pointer-events-none fixed left-4 top-[calc(env(safe-area-inset-top)+0.75rem)] z-[60] -translate-y-[calc(100%+env(safe-area-inset-top)+1rem)] bg-ink px-4 py-3 text-sm text-plaster opacity-0 focus:pointer-events-auto focus:translate-y-0 focus:opacity-100"
      >
        {t.skip}
      </a>

      <motion.header
        // Seamless: the header paints the page's own colour layers, faded by the
        // same rules at the same moment, so it looks transparent and never falls
        // out of step with a tone change, while content still passes behind it.
        className="fixed inset-x-0 top-0 z-50 isolate pt-[env(safe-area-inset-top)] text-fg"
        animate={{ y: hidden && !open ? "-100%" : "0%" }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        <ToneBackdrop inset />
        {/* iOS 26 Safari draws the page behind its floating address bar, above the
            top of the viewport. The header's colour reaches up there too, so no
            content shows between the address bar and the header. */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-full h-[50vh]">
          <ToneBackdrop inset />
        </div>
        <div className="px-gutter flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link href={localizedPath(locale)} aria-label={t.homeLabel} className="-my-2 block py-2">
            <Logo className="h-11 md:h-12" />
          </Link>

          <nav aria-label={t.primary} className="hidden lg:block">
            <ul className="flex items-center gap-9 text-[0.9375rem] font-medium">
              {links.map((link) => {
                const active = route === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={localizedPath(locale, link.href)}
                      aria-current={active ? "page" : undefined}
                      className="group relative inline-flex min-h-11 items-center"
                    >
                      {link.label}
                      <span
                        aria-hidden
                        className={`absolute inset-x-0 bottom-2 h-px origin-left -rotate-[7.5deg] bg-accent transition-transform duration-500 ease-[var(--ease-brunch)] ${
                          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-5">
            <LanguageSwitch locale={locale} label={t.language} className="hidden sm:block" />
            <button
              ref={openerRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="site-overlay"
              aria-label={t.open}
              className="inline-flex size-11 shrink-0 flex-col items-center justify-center gap-[6px] border-[1.5px] border-current transition-transform duration-200 ease-out active:translate-y-px lg:hidden"
            >
              <span aria-hidden className="block h-[2px] w-[18px] bg-current" />
              <span aria-hidden className="block h-[2px] w-[18px] bg-current" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={t.open}
            // Starts half a screen above the viewport (covers the area behind iOS 26
            // Safari's floating address bar); the wipe starts at the screen's top edge.
            className="fixed inset-x-0 bottom-0 top-[-50vh] z-[70] flex flex-col bg-green-night pb-[env(safe-area-inset-bottom)] pt-[calc(50vh+env(safe-area-inset-top))] text-plaster"
            initial={{ clipPath: "polygon(0 0, 100% 0, 100% 33.34%, 0 33.34%)" }}
            animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
            exit={{ clipPath: "polygon(0 0, 100% 0, 100% 33.34%, 0 33.34%)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="px-gutter flex h-[var(--header-h)] items-center justify-between">
              <Link href={localizedPath(locale)} aria-label={t.homeLabel} onClick={close} className="block">
                <Logo className="h-11" />
              </Link>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label={t.close}
                className="inline-flex size-11 shrink-0 items-center justify-center border-[1.5px] border-current transition-transform duration-200 ease-out active:translate-y-px"
              >
                <span aria-hidden className="relative block size-[18px]">
                  <span className="absolute left-0 top-[8px] h-[2px] w-full rotate-45 bg-current" />
                  <span className="absolute left-0 top-[8px] h-[2px] w-full -rotate-45 bg-current" />
                </span>
              </button>
            </div>

            <nav aria-label={t.primary} className="px-gutter flex flex-1 flex-col justify-center">
              <ul className="space-y-1">
                {[{ href: "/", label: t.home }, ...links].map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.25 + i * 0.05, ease: EASE }}
                    style={{ paddingLeft: `${i * 4}vw` }}
                  >
                    <Link
                      href={localizedPath(locale, link.href)}
                      onClick={close}
                      aria-current={route === link.href ? "page" : undefined}
                      className="block py-1 text-h2 aria-[current=page]:text-clay"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="px-gutter flex items-center justify-between border-t border-plaster/15 py-5">
              <LanguageSwitch locale={locale} label={t.language} size="lg" on="dark" />
              <a href={instagram.url} target="_blank" rel="noopener noreferrer" className="text-sm text-plaster/70">
                {instagram.handle}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
