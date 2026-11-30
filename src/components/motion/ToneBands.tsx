"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type RGB = [number, number, number];

function parse(color: string): RGB | null {
  const m = color.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/);
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
}

const mix = (a: RGB, b: RGB, w: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * w)).join(" ")})`;

/**
 * Soft colour hand-offs between sections of different tones. For each pair it
 * uses the empty padding at the bottom of the upper section and the top of the
 * lower one: the upper fades from its colour to a meeting colour, the lower
 * from that meeting colour to its own. The meeting point is weighted by the two
 * paddings so the fade runs at one even speed across both. Measured once and
 * on resize; nothing runs while scrolling. Without JavaScript the sections keep
 * their solid colours.
 */
export function ToneBands() {
  const pathname = usePathname();

  useEffect(() => {
    let frame = 0;
    const apply = () => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-section-tone]"));
      for (const el of sections) {
        el.style.removeProperty("--band-top");
        el.style.removeProperty("--band-bottom");
        el.style.removeProperty("--band-from");
        el.style.removeProperty("--band-to");
      }
      for (let i = 0; i < sections.length - 1; i++) {
        const a = sections[i];
        const b = sections[i + 1];
        const ca = parse(getComputedStyle(a).backgroundColor);
        const cb = parse(getComputedStyle(b).backgroundColor);
        if (!ca || !cb || ca.join() === cb.join()) continue;
        const roomA = parseFloat(getComputedStyle(a).paddingBottom) || 0;
        const roomB = parseFloat(getComputedStyle(b).paddingTop) || 0;
        if (roomA + roomB < 1) continue;
        const meet = mix(ca, cb, roomA / (roomA + roomB));
        a.style.setProperty("--band-bottom", `${roomA}px`);
        a.style.setProperty("--band-to", meet);
        b.style.setProperty("--band-top", `${roomB}px`);
        b.style.setProperty("--band-from", meet);
      }
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(apply);
    };
    schedule();
    window.addEventListener("resize", schedule);
    document.fonts?.ready.then(schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  return null;
}
