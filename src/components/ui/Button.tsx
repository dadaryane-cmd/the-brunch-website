import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  /** primary: solid fill, the one main action. secondary: outline, same size. */
  variant?: "primary" | "secondary";
  /**
   * light: for dark or photographic backgrounds. dark: for light page backgrounds.
   * tone: follows the page's current daylight tone (text colour as fill), so it
   * contrasts whichever tone the page is in while scrolling.
   */
  on?: "light" | "dark" | "tone";
  /** Stretch to the container's width below the sm breakpoint (stacked button pairs). */
  fullOnMobile?: boolean;
};

const STYLES = {
  primary: {
    light: "border-plaster bg-plaster text-ink hover:border-white hover:bg-white active:bg-plaster/90",
    dark: "border-ink bg-ink text-plaster hover:border-green hover:bg-green active:bg-green-night",
    tone: "border-fg bg-fg text-bg hover:opacity-85 active:opacity-75",
  },
  secondary: {
    light: "border-plaster/70 bg-transparent text-plaster hover:border-plaster hover:bg-plaster/10 active:bg-plaster/20",
    dark: "border-ink/60 bg-transparent text-ink hover:border-ink hover:bg-ink/5 active:bg-ink/10",
    tone: "border-fg/60 bg-transparent text-fg hover:border-fg hover:bg-fg/10 active:bg-fg/15",
  },
} as const;

const FOCUS = {
  light: "focus-visible:outline-plaster",
  dark: "focus-visible:outline-ink",
  tone: "focus-visible:outline-fg",
} as const;

/**
 * The site's button (rendered as a link: every action navigates). Internal
 * paths ("/en/menu/") go through next/link, which adds the site's basePath.
 * 48px tall (touch target), one type size and padding for both variants,
 * square corners like the rest of the site, hover / pressed / focus states.
 */
export function Button({ variant = "primary", on = "dark", fullOnMobile = false, className = "", children, href = "#", ...rest }: Props) {
  const Tag = href.startsWith("/") ? Link : "a";
  return (
    <Tag
      {...rest}
      href={href}
      className={`inline-flex min-h-12 select-none items-center justify-center border px-6 text-center text-[0.9375rem] font-medium leading-tight transition-[background-color,border-color,color,transform] duration-200 ease-out active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 ${FOCUS[on]} ${STYLES[variant][on]} ${fullOnMobile ? "w-full sm:w-auto" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
}
