"use client";

import { useEffect, useState } from "react";

const colombo = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Colombo",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

export function LocalTime() {
  // The page is static. Read the clock only after hydration and update on the minute.
  const [time, setTime] = useState("");
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const update = () => {
      const now = new Date();
      setTime(colombo.format(now));
      timer = setTimeout(update, 60_000 - (now.getTime() % 60_000));
    };
    update();
    return () => clearTimeout(timer);
  }, []);

  return time ? (
    <span className="inline-flex items-center gap-2 tabular-nums">
      <span aria-hidden className="size-[3px] rounded-full bg-current" />
      <span className="sr-only">Local time</span>
      {time}
    </span>
  ) : null;
}
