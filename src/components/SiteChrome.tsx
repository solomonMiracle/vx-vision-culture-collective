import { EVENTBRITE_URL } from "@/lib/links";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import logo from "@/assets/vx-logo.png.asset.json";
import { pillars } from "@/lib/pillars";
import { SummitCountdown } from "@/components/SummitCountdown";
import { MeaningLine } from "@/components/MeaningLine";

const nav = [
  ...pillars.map((p) => ({ label: p.name, slug: p.slug })),
];

/** Giant faded VX logo that dissolves into the section behind it. */
export function VXWatermark({ className = "" }: { className?: string }) {
  return (
    <img
      src={logo.url}
      alt=""
      aria-hidden
      className={`pointer-events-none select-none max-w-none ${className}`}
    />
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`sticky top-0 z-50 bg-background/95 backdrop-blur transition-shadow ${scrolled ? "shadow-[0_1px_0_var(--border)]" : ""}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6 md:h-20">
        <Link to="/" className="shrink-0" aria-label="VX home" onClick={() => setOpen(false)}>
          <img src={logo.url} alt="VX" className="h-8 w-auto md:h-10" />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.slug}
              to="/pillars/$slug"
              params={{ slug: n.slug }}
              className="relative px-3 py-2 text-[0.92rem] font-medium text-foreground/75 transition-colors hover:text-foreground"
              activeProps={{ className: "!text-foreground after:absolute after:inset-x-3 after:-bottom-[1px] after:h-0.5 after:bg-primary" }}
            >
              {n.label}
            </Link>
          ))}
          <span className="mx-2 h-5 w-px bg-border" />
          <Link to="/about" className="px-3 py-2 text-[0.92rem] font-medium text-foreground/75 hover:text-foreground" activeProps={{ className: "!text-foreground" }}>
            About
          </Link>
          <Link to="/team" className="px-3 py-2 text-[0.92rem] font-medium text-foreground/75 hover:text-foreground" activeProps={{ className: "!text-foreground" }}>
            Team
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <SummitCountdown />
          <a href={EVENTBRITE_URL} target="_blank" rel="noopener noreferrer" className="hidden items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90 sm:inline-flex">
            Register <ArrowUpRight className="h-4 w-4" />
          </a>
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-6 py-4">
            {nav.map((n) => (
              <Link key={n.slug} to="/pillars/$slug" params={{ slug: n.slug }} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-border py-4 text-2xl font-medium tracking-tight">
                {n.label} <ArrowUpRight className="h-5 w-5 text-muted-foreground" />
              </Link>
            ))}
            <Link to="/about" onClick={() => setOpen(false)} className="flex items-center justify-between py-4 text-2xl font-medium tracking-tight">
              About <ArrowUpRight className="h-5 w-5 text-muted-foreground" />
            </Link>
            <Link to="/team" onClick={() => setOpen(false)} className="flex items-center justify-between border-t border-border py-4 text-2xl font-medium tracking-tight">
              Team <ArrowUpRight className="h-5 w-5 text-muted-foreground" />
            </Link>
            <SummitCountdown className="mt-3 inline-flex w-fit" />
            <a href={EVENTBRITE_URL} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="mt-2 rounded-full bg-primary py-3.5 text-center font-medium text-primary-foreground">
              Register
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

const footerCols = [
  { n: "01", label: "Pillars", links: pillars.map((p) => ({ label: p.name, slug: p.slug })) },
  { n: "02", label: "Organisation", links: [{ label: "About VX", to: "/about" }, { label: "Our team", to: "/team" }] },
  { n: "03", label: "Get involved", links: [{ label: "Partner with us", to: "/about" }, { label: "Speak at VX", to: "/about" }, { label: "Register interest", to: "/about" }] },
] as const;

export function SiteFooter() {
  return (
    <footer className="overflow-hidden bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-[1fr_22rem] md:items-end md:py-24">
        <h2 className="font-display-hero text-5xl md:text-7xl">
          Where ideas <span className="text-accent">meet the world.</span>
        </h2>
        <div className="md:border-l md:border-ink-foreground/15 md:pl-8">
          <Link to="/about" className="inline-flex items-center gap-2 font-medium hover:text-accent">
            Start a conversation <ArrowUpRight className="h-4 w-4" />
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-ink-foreground/60">
            Speaking, exhibiting, sponsorship and media partnerships for our summits and conferences.
          </p>
        </div>
      </div>

      <div className="border-t border-ink-foreground/10">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <img src={logo.url} alt="VX" className="h-14 w-auto" />
            <MeaningLine className="mt-6 text-base md:text-lg" neutral="text-ink-foreground" dot="text-ink-foreground/30" />
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-foreground/85">
              VX organises summits and conferences that bring innovators, founders, investors and creators together on a global stage.
            </p>
          </div>
          {footerCols.map((c, i) => (
            <div key={c.n} className={`md:col-span-2 ${i === 0 ? "md:col-start-7" : ""}`}>
              <p className="mb-6 font-mono text-[0.7rem] uppercase text-accent">{c.n} · {c.label}</p>
              <ul className="space-y-3 text-sm">
                {c.links.map((l) => (
                  <li key={l.label}>
                    {"slug" in l ? (
                      <Link to="/pillars/$slug" params={{ slug: l.slug }} className="text-ink-foreground/80 transition-colors hover:text-ink-foreground">{l.label}</Link>
                    ) : (
                      <Link to={l.to} className="text-ink-foreground/80 transition-colors hover:text-ink-foreground">{l.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div aria-hidden className="relative mx-auto h-[18vw] max-h-[260px] min-h-[120px] max-w-7xl overflow-hidden">
          <VXWatermark className="vx-watermark-sink absolute bottom-0 left-1/2 h-[150%] w-auto -translate-x-1/2 translate-y-[14%]" />
        </div>
      </div>

      <div className="border-t border-ink-foreground/10">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-3">
          <div>
            <p className="font-mono text-[0.68rem] uppercase text-ink-foreground/45">Next summit</p>
            <p className="mt-3">VX Tech & Business Summit · Manchester, UK</p>
            <p className="mt-1 text-ink-foreground/55">10 December 2026, live</p>
          </div>
          <div>
            <p className="font-mono text-[0.68rem] uppercase text-ink-foreground/45">Global outreach</p>
            <p className="mt-3">Africa, the United Kingdom and beyond</p>
            <p className="mt-1 text-ink-foreground/55">Summits, conferences and live media</p>
          </div>
          <div className="md:text-right">
            <p className="font-mono text-[0.68rem] uppercase text-ink-foreground/45">© {new Date().getFullYear()}</p>
            <p className="mt-3">VX Summits &amp; Conferences</p>
            <p className="mt-1 text-ink-foreground/55">All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
