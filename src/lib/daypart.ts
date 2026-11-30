/**
 * Time of day in Yerevan, used to open the site in the matching tone and photo.
 *
 * The site is static, so this runs in the browser: an inline script in <head>
 * (see `daypartScript`) sets <html data-daypart data-clock-tone data-tone>
 * before the first paint, so there is no flash of the daytime version.
 * `?daypart=evening` (or morning/noon/afternoon/night) overrides it for previews.
 */
export type Daypart = "morning" | "noon" | "afternoon" | "evening" | "night";

export const TIME_ZONE = "Asia/Yerevan";

/** Start hour (Yerevan time, 24h) of each part of the day. */
export const DAYPART_STARTS: [number, Daypart][] = [
  [6, "morning"],
  [11, "noon"],
  [16, "afternoon"],
  [19, "evening"],
  [23, "night"],
];

export function daypartForHour(hour: number): Daypart {
  let part: Daypart = "night";
  for (const [start, name] of DAYPART_STARTS) if (hour >= start) part = name;
  return part;
}

/** Current hour and minute in Yerevan. */
export function yerevanTime(now: Date = new Date()): { hour: number; minute: number } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  return { hour: get("hour"), minute: get("minute") };
}

/**
 * Inline, dependency-free version of the above for <head>. The tone used by
 * the daylight colour system equals the daypart name.
 */
export const daypartScript = `(function(){try{
var d=document.documentElement,p=null,q=location.search.match(/[?&]daypart=(morning|noon|afternoon|evening|night)/);
if(q){p=q[1];}else{
var h=Number(new Intl.DateTimeFormat("en-GB",{timeZone:${JSON.stringify(TIME_ZONE)},hour:"numeric",hourCycle:"h23"}).format(new Date()));
var s=${JSON.stringify(DAYPART_STARTS)};p="night";for(var i=0;i<s.length;i++){if(h>=s[i][0])p=s[i][1];}}
d.dataset.daypart=p;d.dataset.clockTone=p;d.dataset.tone=p;
}catch(e){}})();`;
