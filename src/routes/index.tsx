import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import hero from "@/assets/photos/hero-audience.jpg.asset.json";
import mic from "@/assets/photos/speaker-mic.jpg.asset.json";
import stage from "@/assets/photos/keynote-stage.jpg.asset.json";
import crowd from "@/assets/photos/crowd-hall.jpg.asset.json";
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

const stats = [
  ["5", "Pillars of focus"],
  ["Global", "Speakers & partners"],
  ["Africa", "At the centre of the conversation"],
  ["1", "Stage for bold ideas"],
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 pb-10 pt-12 md:pt-20">
        <div className="grid items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="eyebrow mb-6 text-primary">Vision · Experience · Expression</p>
            <h1 className="font-display-x text-[2.9rem] sm:text-7xl lg:text-[6.5rem]">
              Where bold ideas <span className="serif-accent text-accent">meet</span> the world.
            </h1>
          </div>
          <div className="md:col-span-4">
            <p className="text-lg leading-relaxed text-muted-foreground">
              VX brings together innovators, founders, investors, artists and policymakers to turn conversations into
              real-world impact.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/about" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-opacity hover:opacity-90">
                Get involved <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/about" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-medium hover:bg-secondary">
                Our mission
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-sm">
          <img src={hero.url} alt="Audience at a VX conference" className="aspect-[4/5] w-full object-cover sm:aspect-[21/9]" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-ink/80 to-transparent p-6 text-ink-foreground md:p-10">
            <p className="max-w-md text-sm md:text-base">Innovators and underrepresented ecosystems — particularly across Africa — on a global stage.</p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <dl className="grid grid-cols-2 gap-y-10 border-t border-border pt-10 md:grid-cols-4">
          {stats.map(([v, l]) => (
            <div key={l} className="pr-4">
              <dt className="font-display-x text-4xl md:text-5xl">{v}</dt>
              <dd className="mt-2 text-sm text-muted-foreground">{l}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Pillars */}
      <section className="bg-secondary/60 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow mb-4 text-primary">What we do</p>
              <h2 className="font-display-x text-4xl md:text-6xl">Five pillars, <span className="serif-accent">one</span> platform.</h2>
            </div>
            <p className="max-w-sm text-muted-foreground">Multidisciplinary by design — because the future is built where fields collide.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-6">
            {pillars.map((p, i) => (
              <Link
                key={p.slug}
                to="/pillars/$slug"
                params={{ slug: p.slug }}
                className={`group relative overflow-hidden rounded-sm bg-ink ${i < 2 ? "md:col-span-3" : "md:col-span-2"}`}
              >
                <img src={p.image} alt={p.name} loading="lazy" className="img-zoom aspect-[4/3] w-full object-cover opacity-80" />
                <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-ink/90 via-ink/20 to-transparent p-6 text-ink-foreground">
                  <span className="flex justify-between text-sm text-ink-foreground/70">
                    0{i + 1} <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <div>
                    <h3 className="font-display-x text-3xl md:text-4xl">{p.name}</h3>
                    <p className="mt-1 text-ink-foreground/75">{p.tagline}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Mission split */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div className="grid grid-cols-2 gap-4">
          <img src={mic.url} alt="Microphone on stage" loading="lazy" className="aspect-[3/4] w-full rounded-sm object-cover" />
          <img src={stage.url} alt="Keynote presentation" loading="lazy" className="mt-12 aspect-[3/4] w-full rounded-sm object-cover" />
        </div>
        <div>
          <p className="eyebrow mb-4 text-primary">Our purpose</p>
          <h2 className="font-display-x text-4xl md:text-5xl">From conversation to <span className="serif-accent text-primary">creation.</span></h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            VX is a place where ideas move beyond the stage — where people showcase emerging technology, build
            partnerships, discover opportunities and launch what comes next.
          </p>
          <ul className="mt-8 divide-y divide-border border-y border-border">
            {[["Showcase", "Launch products and emerging technology"], ["Connect", "Meet investors, partners and policymakers"], ["Learn", "Exchange knowledge across disciplines"]].map(([t, d]) => (
              <li key={t} className="flex items-baseline justify-between gap-6 py-4">
                <span className="font-medium">{t}</span>
                <span className="text-right text-sm text-muted-foreground">{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
        <img src={crowd.url} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-35" />
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <h2 className="font-display-x max-w-3xl text-4xl md:text-7xl">Your idea belongs <span className="serif-accent">on this stage.</span></h2>
          <p className="mt-6 max-w-xl text-lg text-ink-foreground/75">Speak, exhibit, partner or attend. Be part of building a global institution for bold ideas.</p>
          <Link to="/about" className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-medium text-primary-foreground hover:opacity-90">
            Get involved <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
