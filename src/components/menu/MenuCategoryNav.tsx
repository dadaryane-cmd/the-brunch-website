"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Props = { label: string; categories: { id: string; name: string }[] };

const sectionOf = (id: string) => document.getElementById(`menu-${id}`);

/**
 * Sticky bar of menu sections under the header. The section being read is
 * marked with the short 7.5° stroke; on phones the bar scrolls sideways and
 * keeps the active section in view. Moves up with the header when it hides.
 */
export function MenuCategoryNav({ label, categories }: Props) {
  const [active, setActive] = useState(categories[0]?.id);
  const navRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const lockUntil = useRef(0);

  /**
   * Space the bar takes at the top once stuck: its own height, plus the header
   * when the header is showing (it hides while scrolling down, returns going up).
   */
  const topOffset = useCallback((headerShowing: boolean) => {
    const nav = navRef.current;
    if (!nav) return 0;
    const header = document.querySelector("header")?.offsetHeight ?? 0; // includes the safe area
    return nav.offsetHeight + (headerShowing ? header : 0) + 24;
  }, []);

  // Active section: the last one whose top has passed under the bar. At the very
  // bottom of the page, the last section (short final sections never reach the top).
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (performance.now() < lockUntil.current) return;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current = categories[0]?.id;
      if (atBottom) {
        const last = [...categories].reverse().find((c) => {
          const el = sectionOf(c.id);
          return el && el.getBoundingClientRect().top < window.innerHeight;
        });
        current = last?.id ?? current;
      } else {
        const nav = navRef.current?.getBoundingClientRect();
        const line = (nav ? Math.max(nav.bottom, 0) : 0) + 32;
        for (const c of categories) {
          const el = sectionOf(c.id);
          if (el && el.getBoundingClientRect().top <= line) current = c.id;
        }
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [categories, topOffset]);

  // Keep the active link visible in the sideways-scrolling bar.
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!list || !link) return;
    list.scrollTo({ left: link.offsetLeft - list.clientWidth / 2 + link.offsetWidth / 2, behavior: "smooth" });
  }, [active]);

  const jump = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = sectionOf(id);
    if (!el) return;
    e.preventDefault();
    // The section's own top padding sits under the bar; aim at its heading.
    // Measured from the section (the heading itself can be sticky on wide screens).
    const headingY = el.getBoundingClientRect().top + window.scrollY + (parseFloat(getComputedStyle(el).paddingTop) || 0);
    // The header returns when scrolling up, and stays near the top of the page (see SiteHeader).
    const down = headingY - topOffset(false);
    const headerShowing = down < window.scrollY || down <= 240;
    const y = headerShowing ? headingY - topOffset(true) : down;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setActive(id);
    lockUntil.current = e.timeStamp + (reduce ? 50 : 900);
    window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
    history.replaceState(null, "", `#menu-${id}`);
  };

  return (
    <nav ref={navRef} aria-label={label} className="menu-nav sticky z-40 border-b border-line bg-bg">
      <ul ref={listRef} className="px-gutter flex gap-7 overflow-x-auto [scrollbar-width:none] md:gap-10">
        {categories.map((c) => {
          const isActive = c.id === active;
          return (
            <li key={c.id} className="shrink-0">
              <a
                href={`#menu-${c.id}`}
                data-id={c.id}
                onClick={(e) => jump(e, c.id)}
                aria-current={isActive ? "true" : undefined}
                className={`relative inline-flex min-h-14 items-center whitespace-nowrap text-[0.9375rem] transition-colors duration-200 ${
                  isActive ? "text-fg" : "text-muted hover:text-fg"
                }`}
              >
                {c.name}
                <span
                  aria-hidden
                  className={`absolute bottom-3 left-0 h-[1.5px] w-[1.8em] origin-left -rotate-[7.5deg] bg-accent transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
