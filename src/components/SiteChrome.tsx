import { SOCIAL_LINKS } from "@/lib/links";
import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, ArrowUp, Instagram, Facebook, Linkedin, Youtube } from "lucide-react";
import type { ComponentType } from "react";
import logo from "@/assets/vx-logo.png.asset.json";
import { pillars } from "@/lib/pillars";
import { CONTACT_EMAIL, nextEdition } from "@/lib/platform";
import { MeaningLine } from "@/components/MeaningLine";
import { Button } from "@/components/ui/button";

const nav = [...pillars.map((p) => ({ label: p.name, slug: p.slug }))];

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
  const isHome = useRouterState({ select: state => state.location.pathname === "/" });
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let lastY = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      // Tuck the header away while scrolling down, glide it back on scroll up.
      setHidden(y > 160 && y > lastY);
      lastY = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`${isHome ? `vx-home-header ${scrolled || open ? "is-scrolled" : ""}` : "sticky top-0 bg-background/95 backdrop-blur"} z-50 transition-transform duration-300 ease-out ${hidden && !open ? "-translate-y-full" : "translate-y-0"} ${scrolled ? "shadow-[0_1px_0_var(--border)]" : ""}`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center gap-x-5 px-6 transition-all duration-300 ease-out ${scrolled ? "min-h-14 py-2" : "min-h-16 py-3 lg:min-h-20"} ${isHome ? "vx-home-nav-inner" : ""}`}
      >
        <Link
          to="/"
          className="shrink-0"
          aria-label="VX home"
          onClick={() => setOpen(false)}
        >
          <img
            src={logo.url}
            alt="VX"
            className={`w-auto transition-all duration-500 ease-out ${scrolled ? "h-7" : "h-8 lg:h-9"}`}
          />
          <p
            className={`mt-1 hidden overflow-hidden whitespace-nowrap font-mono text-[0.6rem] uppercase tracking-[0.14em] transition-all duration-500 ease-out sm:block ${scrolled ? "max-h-0 opacity-0" : "max-h-4 opacity-100"}`}
          >
            <span className="text-foreground/70">Vision</span>
            <span className="text-foreground/30"> · </span>
            <span className="text-accent">Experience</span>
            <span className="text-foreground/30"> · </span>
            <span className="text-foreground/70">Expectation</span>
            <span className="text-foreground/30"> · </span>
            <span className="text-primary">Expression</span>
          </p>
        </Link>
        <nav
          aria-label="Main navigation"
          className="ml-auto hidden items-center gap-0.5 xl:flex"
        >
          {isHome ? <div className="vx-home-primary-nav">
            <Link to="/" hash="vx-programme">Programme</Link>
            <Link to="/" hash="vx-voices">Speakers</Link>
            <Link to="/highlights">Highlights</Link>
            <Link to="/insights">Insights</Link>
            <Link to="/about">About</Link>
            <Link to="/team">Team</Link>
          </div> : <>
          {nav.map((n) => (
            <Link
              key={n.slug}
              to="/pillars/$slug"
              params={{ slug: n.slug }}
              className="relative whitespace-nowrap px-2 py-2 text-[0.92rem] font-medium text-foreground/75 transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100"
              activeProps={{
                className: "!text-foreground after:scale-x-100",
              }}
            >
              {n.label}
            </Link>
          ))}
          <span className="mx-2 h-5 w-px bg-border" />
          <Link
            to="/about"
            className="relative px-2 py-2 text-[0.92rem] font-medium text-foreground/75 transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100"
            activeProps={{ className: "!text-foreground after:scale-x-100" }}
          >
            About
          </Link>
          <Link
            to="/team"
            className="relative px-2 py-2 text-[0.92rem] font-medium text-foreground/75 transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100"
            activeProps={{ className: "!text-foreground after:scale-x-100" }}
          >
            Team
          </Link>
          <Link to="/highlights" className="px-2 py-2 text-[0.92rem] font-medium text-foreground/75 hover:text-foreground" activeProps={{ className: "!text-accent" }}>Highlights</Link>
          <Link to="/insights" className="px-2 py-2 text-[0.92rem] font-medium text-foreground/75 hover:text-foreground" activeProps={{ className: "!text-accent" }}>Insights</Link>
          </>}
        </nav>
        <div className="ml-auto flex items-center gap-3 xl:ml-0 xl:border-l xl:border-border xl:pl-4">
          <Button asChild className="hidden rounded-sm sm:inline-flex">
            <Link to="/partners">
              Partner with VX {!isHome && <ArrowUpRight className="h-4 w-4" />}
            </Link>
          </Button>
          <button
            type="button"
            className="group flex h-10 items-center gap-3 rounded-sm bg-primary pl-3 pr-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-primary-foreground transition-colors hover:bg-primary/90 xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-5" aria-hidden>
              <span className={`absolute left-0 h-0.5 w-5 bg-current transition-all duration-300 ${open ? "top-[5px] rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-[5px] h-0.5 bg-current transition-all duration-300 ${open ? "w-0 opacity-0" : "w-3.5"}`} />
              <span className={`absolute left-0 h-0.5 w-5 bg-current transition-all duration-300 ${open ? "top-[5px] -rotate-45" : "top-[10px]"}`} />
            </span>
            <span className="text-[0.72rem]">{open ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>
      <div className={`absolute inset-x-0 top-full xl:hidden [perspective:1400px] ${open ? "" : "pointer-events-none"}`}>
        <div
          inert={!open}
          className={`book-menu origin-top border-t border-border bg-background shadow-2xl ${open ? "is-open" : "pointer-events-none"}`}
        >
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-7xl flex-col px-6 py-3"
          >
            {nav.map((n, i) => (
              <Link
                key={n.slug}
                to="/pillars/$slug"
                params={{ slug: n.slug }}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 border-b border-border/60 py-3.5"
              >
                <span className="font-mono text-[0.65rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-base font-medium">{n.label}</span>
                <ArrowUpRight className="ml-auto h-4 w-4 self-center text-muted-foreground" />
              </Link>
            ))}
            <Link
              to="/about"
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-4 border-b border-border/60 py-3.5"
            >
              <span className="font-mono text-[0.65rem] text-accent">06</span>
              <span className="text-base font-medium">About</span>
              <ArrowUpRight className="ml-auto h-4 w-4 self-center text-muted-foreground" />
            </Link>
            <Link
              to="/team"
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-4 py-3.5"
            >
              <span className="font-mono text-[0.65rem] text-accent">07</span>
              <span className="text-base font-medium">Team</span>
              <ArrowUpRight className="ml-auto h-4 w-4 self-center text-muted-foreground" />
            </Link>
            <Link to="/highlights" onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-t border-border/60 py-3.5"><span className="font-mono text-[0.65rem] text-accent">08</span><span className="text-base font-medium">Highlights</span><ArrowUpRight className="ml-auto h-4 w-4 self-center text-muted-foreground" /></Link>
            <Link to="/insights" onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-t border-border/60 py-3.5"><span className="font-mono text-[0.65rem] text-accent">09</span><span className="text-base font-medium">Insights</span><ArrowUpRight className="ml-auto h-4 w-4 self-center text-muted-foreground" /></Link>
            <div className="flex items-center justify-between gap-3 border-t border-border/60 py-4">
              <span className="text-xs text-muted-foreground">VX 2027 · details to be announced</span>
              <Button asChild className="h-10 rounded-sm px-5">
                <Link to="/partners" onClick={() => setOpen(false)}>Partner with us</Link>
              </Button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}

/** Brand marks the icon library has no glyph for. */
function XMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  );
}

function TikTokMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

const socialIcons: Record<string, ComponentType<{ className?: string }>> = {
  Instagram,
  Facebook,
  Linkedin,
  LinkedIn: Linkedin,
  Youtube,
  YouTube: Youtube,
  X: XMark,
  TikTok: TikTokMark,
};

const footerCols = [
  { label: "Explore", links: pillars.map((p) => ({ label: p.name, slug: p.slug })) },
  {
    label: "VX International",
    links: [
      { label: "About VX", to: "/about" },
      { label: "Our team", to: "/team" },
      { label: "Conference highlights", to: "/highlights" },
      { label: "Insights", to: "/insights" },
    ],
  },
] as const;

export function SiteFooter() {
  const returnTop = () => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  return (
    <footer data-vx-cinematic className="vx-refined-footer">
      <div className="vx-end-wrap">
        <div className="vx-footer-masthead">
          <div className="vx-footer-brand">
            <Link to="/" aria-label="VX International home" className="vx-footer-logo"><img src={logo.url} alt="VX" width={180} height={69} loading="lazy"/></Link>
            <div>
              <p className="vx-footer-brand-name">VX International</p>
              <p className="vx-footer-brand-subtitle">Tech Conferences &amp; Business Summits</p>
            </div>
          </div>
          <div className="vx-footer-edition">
            <div><p>Next summit</p><strong>{nextEdition.name}</strong><span>Date and location to be announced</span></div>
            <Link to="/partners" className="vx-footer-primary">Partner with VX</Link>
          </div>
        </div>
        <div className="vx-footer-main">
          <div className="vx-footer-purpose">
            <p className="vx-footer-statement">Ideas that move<br/>the world.</p>
            <MeaningLine compact className="vx-footer-meaning" neutral="vx-footer-neutral" dot="vx-footer-dot" />
            <p className="vx-footer-description">Independent perspectives. Practical innovation. Lasting connections.</p>
            <p className="vx-footer-outreach">The United Kingdom, Africa, Asia and beyond</p>
          </div>
          {footerCols.map(c => (
            <nav key={c.label} aria-label={c.label} className="vx-footer-column">
              <h2>{c.label}</h2>
              <ul>
                {c.links.map(l => (
                  <li key={l.label}>
                    {"slug" in l ? <Link to="/pillars/$slug" params={{slug:l.slug}}>{l.label}</Link> : <Link to={l.to}>{l.label}</Link>}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="vx-footer-column">
            <h2>Get involved</h2>
            <ul>
              <li><Link to="/partners">Sponsorship &amp; exhibition</Link></li>
              <li><Link to="/partners">Speaking opportunities</Link></li>
              <li><Link to="/partners" hash="academic-collaboration">Research collaboration</Link></li>
              <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
            </ul>
            <nav className="vx-footer-social" aria-label="VX social pages">
              {SOCIAL_LINKS.map(s => {
                const Icon = socialIcons[s.name];
                return <a href={s.url} target="_blank" rel="noopener noreferrer" key={s.name} aria-label={s.name} title={s.name}>{Icon && <Icon className="h-[17px] w-[17px]"/>}</a>;
              })}
            </nav>
          </div>
        </div>
        <div className="vx-footer-base">
          <p>© {new Date().getFullYear()} VX Summits &amp; Conferences. All rights reserved.</p>
          <div>
            <Link to="/disclaimer">Disclaimer &amp; legal notice</Link>
            <button onClick={returnTop} type="button">Back to top <ArrowUp size={16} aria-hidden/></button>
          </div>
        </div>
      </div>
    </footer>
  );
}
