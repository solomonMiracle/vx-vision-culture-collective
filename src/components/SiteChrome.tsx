import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, LayoutGrid, X } from "lucide-react";
import logo from "@/assets/vx-logo.png.asset.json";
import { pillars } from "@/lib/pillars";

const nav = [
  ...pillars.map((p) => ({ label: p.name, slug: p.slug })),
];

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
      <div className="border-b border-border">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-center md:justify-between px-6 text-xs text-muted-foreground">
          <span className="flex items-center gap-3">
            {["Vision", "Experience", "Expression"].map((w, i) => (
              <span key={w} className="flex items-center gap-3">
                {i > 0 && <span className="h-1.5 w-1.5 rotate-45 bg-primary" />}
                <span className="vx-motto-word">{w}</span>
              </span>
            ))}
          </span>
          <span className="hidden md:inline font-nav text-[0.7rem] uppercase tracking-[0.2em]">Tech summits <span className="text-primary">/</span> Conferences <span className="text-primary">/</span> Expos</span>
        </div>
      </div>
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
              className="relative px-3 py-2 font-nav text-[0.82rem] uppercase tracking-[0.12em] text-foreground/70 transition-colors hover:text-foreground"
              activeProps={{ className: "!text-foreground after:absolute after:inset-x-3 after:-bottom-[1px] after:h-[3px] after:rounded-full after:bg-gradient-vx" }}
            >
              {n.label}
            </Link>
          ))}
          <span className="mx-2 h-5 w-px bg-border" />
          <Link to="/about" className="px-3 py-2 font-nav text-[0.82rem] uppercase tracking-[0.12em] text-foreground/70 hover:text-foreground" activeProps={{ className: "!text-foreground" }}>
            About
          </Link>
          <Link to="/team" className="px-3 py-2 font-nav text-[0.82rem] uppercase tracking-[0.12em] text-foreground/70 hover:text-foreground" activeProps={{ className: "!text-foreground" }}>
            Team
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/about" className="hidden items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 font-nav text-[0.78rem] uppercase tracking-[0.12em] text-primary-foreground transition-colors hover:opacity-90 sm:inline-flex">
            Get involved <ArrowUpRight className="h-4 w-4" />
          </Link>
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" /> : <LayoutGrid className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-6 py-4">
            {nav.map((n) => (
              <Link key={n.slug} to="/pillars/$slug" params={{ slug: n.slug }} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-border py-4 font-nav text-2xl">
                {n.label} <ArrowUpRight className="h-5 w-5 text-muted-foreground" />
              </Link>
            ))}
            <Link to="/about" onClick={() => setOpen(false)} className="flex items-center justify-between py-4 font-nav text-2xl">
              About <ArrowUpRight className="h-5 w-5 text-muted-foreground" />
            </Link>
            <Link to="/team" onClick={() => setOpen(false)} className="flex items-center justify-between border-t border-border py-4 font-nav text-2xl">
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
        <p aria-hidden className="mt-20 select-none font-display-x text-[45vw] leading-[0.75] text-ink-foreground/[0.06] md:text-[22rem]">
          VX
        </p>
        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-ink-foreground/10 pt-6 text-sm text-ink-foreground/50 sm:flex-row">
          <span>© {new Date().getFullYear()} VX. All rights reserved.</span>
          <span>Tech summits & conferences</span>
        </div>
      </div>
    </footer>
  );
}
