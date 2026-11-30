"use client";

import { useEffect, useState } from "react";
import { yerevanTime } from "@/lib/daypart";

type Props = {
  hours: { opens: string; closes: string };
  /** Copy with a `{time}` placeholder, e.g. "Open now, until {time}". */
  openNow: string;
  closedNow: string;
};

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/**
 * "Open now, until 22:00" / "Closed, opens at 10:00", computed in the browser
 * from the current time in Yerevan and refreshed every minute. Renders nothing
 * on the server (the static HTML can't know the visitor's time).
 */
export function OpenStatus({ hours, openNow, closedNow }: Props) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => {
      const { hour, minute } = yerevanTime();
      setNow(hour * 60 + minute);
    };
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  if (now === null) return null;

  const opens = toMinutes(hours.opens);
  let closes = toMinutes(hours.closes);
  if (closes <= opens) closes += 24 * 60; // "00:00" means midnight
  const t = now < opens && now + 24 * 60 < closes ? now + 24 * 60 : now;
  const open = t >= opens && t < closes;

  return (
    <p className="flex items-center gap-2 text-[0.9375rem]" aria-live="polite">
      <span aria-hidden className={`size-2 rounded-full ${open ? "bg-accent" : "bg-muted"}`} />
      {(open ? openNow : closedNow).replace("{time}", open ? hours.closes : hours.opens)}
    </p>
  );
}
