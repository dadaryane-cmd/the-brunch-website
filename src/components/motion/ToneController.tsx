"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type { Tone } from "./ToneSection";

/**
 * Blends the page's daylight tone with the scroll position (see "Daylight
 * tones" in globals.css).
 *
 * - Scroll-linked: where two sections of different tones meet, the background
 *   mixes from one colour to the other while that boundary travels up the
 *   screen (from `start` to `end`, shares of the screen height). Scrolling
 *   slowly changes the colour slowly; stopping halfway leaves it halfway. The
 *   same position always gives the same colour, in either direction.
 * - The background is the fixed tone layers' opacity (composited, no repaint),
 *   written straight to the layers of the page and the header, so both match.
 * - Text, lines and accents swap once per boundary at `swap` (share of the
 *   blend), where text in both tones reads best on the mixed background, and
 *   fade over a short CSS transition. A small band around the swap point stops
 *   them flipping back and forth when the scroll hovers there.
 * - Clay <-> green has a shorter blend zone: no mix of the two keeps text fully
 *   readable, so the page doesn't sit in between for long.
 */
type Zone = { start: number; end: number; swap: number };
const DEFAULT_ZONE: Zone = { start: 0.9, end: 0.35, swap: 0.4 };
const ZONES: Record<string, Zone> = {
  "afternoon|evening": { start: 0.75, end: 0.45, swap: 0.45 },
  "evening|night": { start: 0.9, end: 0.35, swap: 0.5 },
};
const SWAP_BAND = 0.06;

/** Stacking order of the layers in <ToneBackdrop> (later is on top). */
const ORDER: Tone[] = ["morning", "afternoon", "evening", "night"];

const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp01 = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t);
const zoneFor = (a: Tone, b: Tone) => ZONES[`${a}|${b}`] ?? ZONES[`${b}|${a}`] ?? DEFAULT_ZONE;

export function ToneController() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-section-tone]"));
    if (!sections.length) return;
    const tones = sections.map((s) => s.dataset.sectionTone as Tone);

    // Where the tone changes: the first section of each run of one tone.
    const boundaries = sections
      .map((el, i) => ({ el, from: tones[i - 1], to: tones[i] }))
      .filter((b, i) => i > 0 && b.from !== b.to)
      .map((b) => ({ ...b, zone: zoneFor(b.from, b.to) }));

    const layers = Array.from(document.querySelectorAll<HTMLElement>(".tone-layer"));
    const written = new Map<HTMLElement, string>();
    let textTone = root.dataset.tone as Tone | undefined;
    let frame = 0;

    const setLayers = (a: Tone, b: Tone, p: number) => {
      // Lower layer fully on, the upper one at its share: the same mix whichever way the two are stacked.
      const aBelow = ORDER.indexOf(a) < ORDER.indexOf(b);
      for (const layer of layers) {
        const t = layer.dataset.for as Tone;
        let o = 0;
        if (p <= 0) o = t === a ? 1 : 0;
        else if (p >= 1) o = t === b ? 1 : 0;
        else if (t === a) o = aBelow ? 1 : 1 - p;
        else if (t === b) o = aBelow ? p : 1;
        const value = o.toFixed(3);
        if (written.get(layer) !== value) {
          layer.style.opacity = value;
          written.set(layer, value);
        }
      }
    };

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      let a = tones[0];
      let b = tones[0];
      let p = 0;
      let swap = 0.5;
      for (const bd of boundaries) {
        const top = bd.el.getBoundingClientRect().top;
        const raw = clamp01((bd.zone.start * vh - top) / ((bd.zone.start - bd.zone.end) * vh));
        if (raw <= 0) break;
        a = bd.from;
        b = bd.to;
        p = smooth(raw);
        swap = bd.zone.swap;
        if (raw < 1) break;
      }

      setLayers(a, b, p);
      root.dataset.bgTone = p >= 0.5 ? b : a;

      // Text: swap at the readable point, with a band so it can't flicker.
      let next: Tone;
      if (a === b || p >= 1) next = b;
      else if (p <= 0) next = a;
      else if (textTone === b) next = p < swap - SWAP_BAND ? a : b;
      else if (textTone === a) next = p > swap + SWAP_BAND ? b : a;
      else next = p >= swap ? b : a;
      if (next !== textTone) {
        textTone = next;
        root.dataset.tone = next;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // First paint of a page (load, back/forward, navigation): no text fade.
    root.dataset.toneInstant = "";
    update();
    requestAnimationFrame(() => requestAnimationFrame(() => delete root.dataset.toneInstant));

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      for (const layer of layers) layer.style.opacity = "";
    };
  }, [pathname]);

  return null;
}
