"use client";

import { useSyncExternalStore } from "react";

/**
 * Where the scroll-driven effects run (hero arch opening, sideways gallery):
 * large screens with a mouse, and no reduced-motion preference. Phones and
 * tablets get still, cheaper versions. The same condition is the `rich:`
 * Tailwind variant in globals.css; keep the two in sync.
 */
export const RICH_MOTION_QUERY = "(min-width: 64rem) and (hover: hover) and (prefers-reduced-motion: no-preference)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(RICH_MOTION_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/** True where the rich, scroll-driven effects should run. False on the server. */
export function useRichMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(RICH_MOTION_QUERY).matches,
    () => false,
  );
}
