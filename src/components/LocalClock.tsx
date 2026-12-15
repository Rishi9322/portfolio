"use client";

import { useEffect, useState } from "react";

/* Live Mumbai time. Renders nothing until mounted, so server and client never disagree. */
export function LocalClock() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);
  return (
    <span suppressHydrationWarning>
      Mumbai {now ?? "--:--"} IST
    </span>
  );
}
