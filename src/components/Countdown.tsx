import { useEffect, useState } from "react";

const TARGET = new Date("2026-12-10T09:00:00Z").getTime();

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [
    { l: "Days", v: Math.floor(s / 86400) },
    { l: "Hours", v: Math.floor((s % 86400) / 3600) },
    { l: "Minutes", v: Math.floor((s % 3600) / 60) },
    { l: "Seconds", v: s % 60 },
  ];
}

export function Countdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const p = parts(now === null ? 0 : TARGET - now);
  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3">
      {p.map((x) => (
        <div key={x.l} className="rounded-sm border border-foreground/15 bg-background/60 px-3 py-4 text-center backdrop-blur sm:min-w-24">
          <div className="font-display-x text-3xl tabular-nums text-foreground sm:text-5xl">
            {now === null ? "--" : String(x.v).padStart(2, "0")}
          </div>
          <div className="eyebrow mt-2 text-[0.65rem] text-muted-foreground">{x.l}</div>
        </div>
      ))}
    </div>
  );
}
