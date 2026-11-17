import { EVENTBRITE_URL, SOCIAL_LINKS } from "@/lib/links";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X, Instagram, Facebook, Linkedin } from "lucide-react";
import logo from "@/assets/vx-logo.png.asset.json";
import { pillars } from "@/lib/pillars";
import { SummitCountdown } from "@/components/SummitCountdown";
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
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-background/95 backdrop-blur transition-shadow ${scrolled ? "shadow-[0_1px_0_var(--border)]" : ""}`}
    >
      <div className="mx-auto grid min-h-16 max-w-7xl lg:min-h-24 grid-cols-[auto_1fr] items-center gap-x-6 gap-y-3 px-6 py-4 lg:grid-cols-[auto_1fr_auto]">
        <Link
          to="/"
          className="shrink-0 lg:row-span-2"
          aria-label="VX home"
          onClick={() => setOpen(false)}
        >
          <img src={logo.url} alt="VX" className="h-8 w-auto lg:h-9" />
          <MeaningLine className="mt-1 hidden text-[0.62rem] font-medium uppercase tracking-[0.18em] lg:flex" />
        </Link>
        <nav
          aria-label="Main navigation"
          className="hidden flex-wrap items-center justify-end gap-0.5 lg:col-span-2 lg:col-start-2 lg:row-start-2 lg:flex"
        >
          {nav.map((n) => (
            <Link
              key={n.slug}
              to="/pillars/$slug"
              params={{ slug: n.slug }}
              className="relative px-3 py-2 text-[0.92rem] font-medium text-foreground/75 transition-colors hover:text-foreground"
              activeProps={{
                className:
                  "!text-foreground after:absolute after:inset-x-3 after:-bottom-[1px] after:h-0.5 after:bg-primary",
              }}
            >
              {n.label}
            </Link>
          ))}
          <span className="mx-2 h-5 w-px bg-border" />
          <Link
            to="/about"
            className="px-3 py-2 text-[0.92rem] font-medium text-foreground/75 hover:text-foreground"
            activeProps={{ className: "!text-foreground" }}
          >
            About
          </Link>
          <Link
            to="/team"
            className="px-3 py-2 text-[0.92rem] font-medium text-foreground/75 hover:text-foreground"
            activeProps={{ className: "!text-foreground" }}
          >
            Team
          </Link>
        </nav>
        <div className="col-start-2 row-start-1 flex items-center justify-end gap-3 lg:col-start-3">
          <SummitCountdown className="hidden sm:inline-flex" />
          <Button asChild className="hidden rounded-sm sm:inline-flex">
            <a href={EVENTBRITE_URL} target="_blank" rel="noopener noreferrer">
              Register <ArrowUpRight className="h-4 w-4" />
            </a>
          </Button>
          <Button
            variant="outline"
            className="h-10 gap-2 rounded-sm px-3 text-sm font-medium lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>{open ? "Close" : "Menu"}</span>
          </Button>
        </div>
      </div>
      <div
        aria-hidden={!open}
        inert={!open}
        className={`grid bg-background transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none lg:hidden ${open ? "grid-rows-[1fr] border-t border-border" : "grid-rows-[0fr]"}`}
      >
        <div className={`vx-menu min-h-0 overflow-hidden ${open ? "is-open" : ""}`}>
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-7xl flex-col px-6 py-4"
          >
            {nav.map((n) => (
              <Link
                key={n.slug}
                to="/pillars/$slug"
                params={{ slug: n.slug }}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-border py-3.5 text-lg font-medium"
              >
                {n.label} <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            ))}
            <Link
              to="/about"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between py-3.5 text-lg font-medium"
            >
              About <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
            </Link>
            <Link
              to="/team"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-t border-border py-3.5 text-lg font-medium"
            >
              Team <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
            </Link>
            <SummitCountdown className="mt-3 inline-flex w-fit" />
            <Button asChild className="mt-3 h-11 rounded-sm">
              <a
                href={EVENTBRITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                Register
              </a>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}

const footerCols = [
  { n: "01", label: "Pillars", links: pillars.map((p) => ({ label: p.name, slug: p.slug })) },
  {
    n: "02",
    label: "Organisation",
    links: [
      { label: "About VX", to: "/about" },
      { label: "Our team", to: "/team" },
    ],
  },
  { n: "03", label: "Get involved", links: [{ label: "Partnerships & speaking", to: "/about" }] },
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
            to="/about"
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
              {SOCIAL_LINKS.map((social, index) => {
                const Icon = [Instagram, Facebook, Linkedin][index];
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
            <p className="mt-3">VX International Tech Conference UK · Manchester</p>
            <p className="mt-1 text-ink-foreground/55">10 December 2026, live</p>
          </div>
          <div>
            <p className="font-mono text-[0.68rem] uppercase text-ink-foreground/45">
              Global outreach
            </p>
            <p className="mt-3">Africa, the United Kingdom and beyond</p>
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
