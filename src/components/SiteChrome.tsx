import { Link } from "@tanstack/react-router";
import logo from "@/assets/vx-logo.png.asset.json";
import { pillars } from "@/lib/pillars";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5">
        <Link to="/" className="flex items-center gap-2" aria-label="VX home">
          <img src={logo.url} alt="VX" className="h-9 w-auto" />
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-semibold md:flex">
          {pillars.map((p) => (
            <Link
              key={p.slug}
              to="/pillars/$slug"
              params={{ slug: p.slug }}
              className="text-foreground/80 transition-colors hover:text-primary"
              activeProps={{ className: "text-primary" }}
            >
              {p.name}
            </Link>
          ))}
          <Link to="/about" className="text-foreground/80 hover:text-primary" activeProps={{ className: "text-primary" }}>
            About
          </Link>
        </nav>
        <Link
          to="/about"
          className="rounded-sm bg-primary px-4 py-2 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Join VX
        </Link>
      </div>
      <nav className="flex gap-5 overflow-x-auto border-t border-border px-5 py-2 text-sm font-semibold md:hidden">
        {pillars.map((p) => (
          <Link key={p.slug} to="/pillars/$slug" params={{ slug: p.slug }} className="whitespace-nowrap text-foreground/80" activeProps={{ className: "text-primary" }}>
            {p.name}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <p className="font-display-x text-5xl text-gradient-vx">VX</p>
          <p className="mt-3 text-sm text-ink-foreground/70">Vision. Experience. Expression.</p>
        </div>
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-ink-foreground/50">Pillars</p>
          <ul className="space-y-2 text-sm">
            {pillars.map((p) => (
              <li key={p.slug}>
                <Link to="/pillars/$slug" params={{ slug: p.slug }} className="hover:text-primary">{p.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-ink-foreground/50">VX</p>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-primary">About & mission</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10 px-5 py-5 text-center text-xs text-ink-foreground/50">
        © {new Date().getFullYear()} VX. Ideas that move the world.
      </div>
    </footer>
  );
}
