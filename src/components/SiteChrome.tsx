import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import logo from "@/assets/vx-logo.png.asset.json";
import { pillars } from "@/lib/pillars";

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
    <header className={`sticky top-0 z-50 backdrop-blur-md transition-all duration-300 ${scrolled ? "bg-ink/95 shadow-[0_8px_30px_-12px_var(--primary)] border-b border-primary/40" : "bg-background/70"}`}>
      <div className={`hidden overflow-hidden border-b border-border transition-all duration-300 md:block ${scrolled ? "max-h-0 border-transparent" : "max-h-9"}`}>
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-6 text-xs text-muted-foreground">
          <span>Vision · Experience · Expression</span>
          <span>Tech summits · Conferences · Expos</span>
        </div>
      </div>
      <div className={`mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6 transition-all duration-300 ${scrolled ? "md:h-16" : "md:h-20"}`}>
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
          <Link to="/about" className="hidden items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90 sm:inline-flex">
            Get involved <ArrowUpRight className="h-4 w-4" />
          </Link>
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
            <Link to="/about" onClick={() => setOpen(false)} className="mt-2 rounded-full bg-primary py-3.5 text-center font-medium text-primary-foreground">
              Get involved
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="overflow-hidden bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <img src={logo.url} alt="VX" className="h-14 w-auto" />
            <p className="mt-6 max-w-sm text-ink-foreground/65">
              VX organises tech summits and conferences that bring innovators, founders, investors and creators together on a global stage.
            </p>
          </div>
          <div className="md:col-span-3">
            <p className="eyebrow mb-5 text-ink-foreground/45">Pillars</p>
            <ul className="space-y-3">
              {pillars.map((p) => (
                <li key={p.slug}>
                  <Link to="/pillars/$slug" params={{ slug: p.slug }} className="text-ink-foreground/80 transition-colors hover:text-ink-foreground">{p.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="eyebrow mb-5 text-ink-foreground/45">Organisation</p>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-ink-foreground/80 hover:text-ink-foreground">About VX</Link></li>
              <li><Link to="/team" className="text-ink-foreground/80 hover:text-ink-foreground">Our team</Link></li>
              <li><Link to="/about" className="text-ink-foreground/80 hover:text-ink-foreground">Partner with us</Link></li>
              <li><Link to="/about" className="text-ink-foreground/80 hover:text-ink-foreground">Speak at VX</Link></li>
            </ul>
          </div>
        </div>
        <div aria-hidden className="relative mt-8 h-[22vw] max-h-[320px] min-h-[150px] overflow-hidden">
          <VXWatermark className="vx-watermark-sink absolute bottom-0 left-1/2 h-[150%] w-auto -translate-x-1/2 translate-y-[14%]" />
        </div>
        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-ink-foreground/10 pt-6 text-sm text-ink-foreground/50 sm:flex-row">
          <span>© {new Date().getFullYear()} VX. All rights reserved.</span>
          <span>Tech summits & conferences</span>
        </div>
      </div>
    </footer>
  );
}
