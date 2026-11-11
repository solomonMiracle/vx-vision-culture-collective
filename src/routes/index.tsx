import { createFileRoute, Link } from "@tanstack/react-router";
import stage from "@/assets/vx-stage.jpg";
import { pillars } from "@/lib/pillars";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VX — Vision. Experience. Expression." },
      { name: "description", content: "A global stage for bold ideas in tech, business, innovation, art & culture and fashion." },
      { property: "og:title", content: "VX — Vision. Experience. Expression." },
      { property: "og:description", content: "A global stage for bold ideas in tech, business, innovation, art & culture and fashion." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const words = [
  { l: "V", w: "Vision", d: "Seeing the future before it arrives." },
  { l: "X", w: "Experience", d: "Ideas you can touch, test and launch." },
  { l: "X", w: "Expression", d: "Every culture, every voice, one stage." },
];

function Index() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
        <img src={stage} alt="VX conference stage" width={1600} height={912} className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-scrim" />
        <div className="mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-end px-5 pb-16 pt-32">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-primary">Global innovation platform</p>
          <h1 className="font-display-x max-w-4xl text-5xl sm:text-7xl lg:text-8xl">
            Ideas that <span className="text-gradient-vx">move</span> the world.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-foreground/80">
            Innovators, founders, artists and leaders from Africa and every corner of the globe — on one stage.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/about" className="rounded-sm bg-primary px-6 py-3 font-bold text-primary-foreground hover:opacity-90">Join the movement</Link>
            <a href="#pillars" className="rounded-sm border border-ink-foreground/30 px-6 py-3 font-bold hover:bg-ink-foreground/10">Explore pillars</a>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl md:grid-cols-3">
          {words.map((x, i) => (
            <div key={x.w} className="border-border p-8 md:border-r md:last:border-r-0 max-md:border-b">
              <p className={`font-display-x text-6xl ${i === 0 ? "text-accent" : "text-primary"}`}>{x.l}</p>
              <p className="mt-3 font-display text-xl font-extrabold">{x.w}</p>
              <p className="mt-1 text-muted-foreground">{x.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pillars" className="mx-auto max-w-7xl px-5 py-20">
        <div className="mb-10 flex items-end justify-between gap-6">
          <h2 className="font-display-x text-4xl sm:text-6xl">Five pillars.<br />One platform.</h2>
        </div>
        <div className="grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p, i) => (
            <Link
              key={p.slug}
              to="/pillars/$slug"
              params={{ slug: p.slug }}
              className="group flex min-h-64 flex-col justify-between bg-card p-8 transition-colors hover:bg-ink hover:text-ink-foreground"
            >
              <span className="text-sm font-bold text-muted-foreground group-hover:text-primary">0{i + 1}</span>
              <div>
                <h3 className="font-display-x text-4xl">{p.name}</h3>
                <p className="mt-2 font-semibold text-primary">{p.tagline}</p>
                <p className="mt-3 text-sm text-muted-foreground group-hover:text-ink-foreground/70">{p.description}</p>
              </div>
            </Link>
          ))}
          <Link to="/about" className="flex min-h-64 flex-col justify-end bg-gradient-vx p-8 text-primary-foreground">
            <h3 className="font-display-x text-4xl">Your idea belongs here.</h3>
            <p className="mt-3 font-semibold">Speak, exhibit or partner with VX →</p>
          </Link>
        </div>
      </section>

      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-2">
          <h2 className="font-display-x text-4xl sm:text-6xl">From conversation to <span className="text-gradient-vx">creation.</span></h2>
          <ul className="grid gap-6 sm:grid-cols-2">
            {[["Showcase", "Launch products and emerging technology."], ["Connect", "Meet investors, partners and policymakers."], ["Learn", "Exchange knowledge across disciplines."], ["Rise", "A global spotlight for Africa's innovators."]].map(([t, d]) => (
              <li key={t} className="border-t border-ink-foreground/20 pt-4">
                <p className="font-display text-xl font-extrabold">{t}</p>
                <p className="mt-1 text-sm text-ink-foreground/70">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
