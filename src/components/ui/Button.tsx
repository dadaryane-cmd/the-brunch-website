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
  /** md: the main action of a section. sm: repeated small actions (one per branch). */
  size?: "md" | "sm";
};

const SIZES = {
  md: "min-h-12 px-6 text-base md:min-h-14 md:px-8 md:text-[1.0625rem]",
  sm: "min-h-11 px-5 text-[0.9375rem]",
} as const;

const STYLES = {
  primary: {
    light: "border-plaster bg-plaster text-ink hover:border-white hover:bg-white active:bg-plaster/90",
    dark: "border-ink bg-ink text-plaster hover:border-green hover:bg-green active:bg-green-night",
    tone: "border-fg bg-fg text-on-fg hover:opacity-85 active:opacity-75",
  },
  secondary: {
    light: "border-plaster bg-plaster/5 text-plaster hover:bg-plaster/15 active:bg-plaster/25",
    dark: "border-ink bg-transparent text-ink hover:bg-ink/8 active:bg-ink/15",
    tone: "border-fg bg-transparent text-fg hover:bg-fg/10 active:bg-fg/15",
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
 * Sizes: md is 48px tall on phones and 56px from 48rem with 16-17px semibold
 * text; sm is 44px (the minimum touch target) for repeated per-item actions.
 * Both variants share size and a full-strength 1.5px border, so a pair lines
 * up and the outline is as visible as the fill. Square corners, hover /
 * pressed / focus states.
 */
export function Button({ variant = "primary", on = "dark", fullOnMobile = false, size = "md", className = "", children, href = "#", ...rest }: Props) {
  const Tag = href.startsWith("/") ? Link : "a";
  return (
    <Tag
      {...rest}
      href={href}
      className={`inline-flex select-none items-center justify-center border-[1.5px] text-center font-semibold leading-tight tracking-[-0.005em] transition-[background-color,border-color,color,transform] duration-200 ease-out active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 ${SIZES[size]} ${FOCUS[on]} ${STYLES[variant][on]} ${fullOnMobile ? "w-full sm:w-auto" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
}
