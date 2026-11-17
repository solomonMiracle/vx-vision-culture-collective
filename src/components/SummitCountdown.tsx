import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

/** VX Tech Summit, Manchester, 10 December 2026, 09:00 UTC. */
export const SUMMIT_DATE = new Date("2026-12-10T09:00:00Z");

function parts(now: number) {
  const ms = Math.max(0, SUMMIT_DATE.getTime() - now);
  const s = Math.floor(ms / 1000);
  return {
    d: Math.floor(s / 86400),
    h: Math.floor((s % 86400) / 3600),
    m: Math.floor((s % 3600) / 60),
    s: s % 60,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Small live countdown to the Manchester summit, shown in the navbar. */
export function SummitCountdown({ className = "hidden md:inline-flex" }: { className?: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const t = now === null ? null : parts(now);

  return (
    <Link
      to="/"
      hash="summit"
      className={`group shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-border px-3.5 py-1.5 text-xs transition-colors hover:border-primary/60 ${className}`}
      aria-label="Countdown to the VX Tech and Business Summit in Manchester on 10 December 2026"
    >
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
      <span className="font-medium text-foreground/80">Manchester</span>
      <span className="tabular-nums text-muted-foreground" suppressHydrationWarning>
        {t ? `${t.d}d ${pad(t.h)}h ${pad(t.m)}m ${pad(t.s)}s` : "10 Dec 2026"}
      </span>
    </Link>
  );
}
