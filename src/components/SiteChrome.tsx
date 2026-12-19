import { SOCIAL_LINKS } from "@/lib/links";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Facebook, Linkedin, Youtube } from "lucide-react";
import type { ComponentType } from "react";
import logo from "@/assets/vx-logo.png.asset.json";
import { pillars } from "@/lib/pillars";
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
      className={`sticky top-0 z-50 bg-background/95 backdrop-blur transition-transform duration-500 ease-out ${hidden && !open ? "-translate-y-full" : "translate-y-0"} ${scrolled ? "shadow-[0_1px_0_var(--border)]" : ""}`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center gap-x-5 px-6 transition-all duration-500 ease-out ${scrolled ? "min-h-14 py-2" : "min-h-16 py-3 lg:min-h-20"}`}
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
        </nav>
        <div className="ml-auto flex items-center gap-3 xl:ml-0 xl:border-l xl:border-border xl:pl-4">
          <Button asChild className="hidden rounded-sm sm:inline-flex">
            <Link to="/partners">
              Partner with us <ArrowUpRight className="h-4 w-4" />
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
  { n: "01", label: "Pillars", links: pillars.map((p) => ({ label: p.name, slug: p.slug })) },
  {
    n: "02",
    label: "Organisation",
    links: [
      { label: "About VX", to: "/about" },
      { label: "Our team", to: "/team" },
      { label: "Conference highlights", to: "/highlights" },
      { label: "Insights", to: "/insights" },
      { label: "Disclaimer & legal notice", to: "/disclaimer" },
    ],
  },
  { n: "03", label: "Get involved", links: [{ label: "Partner with VX", to: "/partners" }] },
] as const;

export function SiteFooter() {
  return (
    <footer className="overflow-hidden bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-[1fr_22rem] md:items-end md:py-24">
        <h2 className="font-display-hero text-5xl md:text-7xl">
          Where ideas <span className="text-accent">meet the world.</span>
        </h2>
        <div className="md:border-l md:border-ink-foreground/15 md:pl-8">
          <Link
            to="/partners"
            className="inline-flex items-center gap-2 font-medium hover:text-accent"
          >
            Start a conversation <ArrowUpRight className="h-4 w-4" />
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-ink-foreground/60">
            Speaking, exhibiting, sponsorship and media partnerships for our summits and
            conferences.
          </p>
        </div>
      </div>

      <div className="border-t border-ink-foreground/10">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <img src={logo.url} alt="VX" className="h-14 w-auto" />
            <MeaningLine
              className="mt-6 text-base md:text-lg"
              neutral="text-ink-foreground"
              dot="text-ink-foreground/30"
            />
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-foreground/85">
              Independent perspectives. Practical innovation. Lasting connections.
            </p>
            <nav aria-label="VX social pages" className="mt-6 flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((social) => {
                const Icon = socialIcons[social.name];
                return (
                  <Button
                    asChild
                    key={social.name}
                    variant="outline"
                    size="sm"
                    className="bg-transparent text-ink-foreground"
                  >
                    <a href={social.url} target="_blank" rel="noopener noreferrer">
                      {Icon && <Icon />} {social.name}
                    </a>
                  </Button>
                );
              })}
            </nav>
          </div>
          {footerCols.map((c, i) => (
            <div key={c.n} className={`md:col-span-2 ${i === 0 ? "md:col-start-7" : ""}`}>
              <p className="mb-6 font-mono text-[0.7rem] uppercase text-accent">
                {c.n} · {c.label}
              </p>
              <ul className="space-y-3 text-sm">
                {c.links.map((l) => (
                  <li key={l.label}>
                    {"slug" in l ? (
                      <Link
                        to="/pillars/$slug"
                        params={{ slug: l.slug }}
                        className="text-ink-foreground/80 transition-colors hover:text-ink-foreground"
                      >
                        {l.label}
                      </Link>
                    ) : (
                      <Link
                        to={l.to}
                        className="text-ink-foreground/80 transition-colors hover:text-ink-foreground"
                      >
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div
          aria-hidden
          className="relative mx-auto h-[18vw] max-h-[260px] min-h-[120px] max-w-7xl overflow-hidden"
        >
          <VXWatermark className="vx-watermark-sink absolute bottom-0 left-1/2 h-[150%] w-auto -translate-x-1/2 translate-y-[14%]" />
        </div>
      </div>

      <div className="border-t border-ink-foreground/10">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-3">
          <div>
            <p className="font-mono text-[0.68rem] uppercase text-ink-foreground/45">Next summit</p>
            <p className="mt-3">VX 2027</p>
            <p className="mt-1 text-ink-foreground/55">Date and location to be announced</p>
          </div>
          <div>
            <p className="font-mono text-[0.68rem] uppercase text-ink-foreground/45">
              Global outreach
            </p>
            <p className="mt-3">The United Kingdom, Africa, Asia and beyond</p>
          </div>
          <div className="md:text-right">
            <p className="font-mono text-[0.68rem] uppercase text-ink-foreground/45">
              © {new Date().getFullYear()}
            </p>
            <p className="mt-3">VX Summits &amp; Conferences</p>
            <p className="mt-1 text-ink-foreground/55">All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
