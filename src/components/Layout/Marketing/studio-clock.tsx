"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";

const ZONE = "Asia/Kolkata";

/** The studio’s local time and whether it is open, from the hours in site.ts. Blank until mounted, so server and browser agree. */
export function StudioClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const t = setInterval(tick, 30_000);
    return () => clearInterval(t);
  }, []);
  if (!now) return <span className="tabular-nums">--:-- IST</span>;
  const time = new Intl.DateTimeFormat("en-GB", { timeZone: ZONE, hour: "2-digit", minute: "2-digit", hour12: false }).format(now);
  const day = new Intl.DateTimeFormat("en-US", { timeZone: ZONE, weekday: "long" }).format(now);
  const open = (site.hours.days as readonly string[]).includes(day) && time >= site.hours.opens && time < site.hours.closes;
  return (
    <span className="inline-flex items-center gap-2 tabular-nums">
      <span aria-hidden className={`size-2 rounded-full ${open ? "bg-[#4ade80]" : "bg-muted-foreground"}`} />
      {time} IST, {open ? "studio open" : "studio closed"}
    </span>
  );
}
