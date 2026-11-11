import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Mic, Presentation, Users, Radio } from "lucide-react";
import hero from "@/assets/events/hero-summit.jpg";
import expo from "@/assets/events/tech-expo.jpg";
import networking from "@/assets/events/networking.jpg";
import pitch from "@/assets/events/innovation-pitch.jpg";
import heroVideo from "@/assets/events/hero-summit.mp4.asset.json";
import logo from "@/assets/vx-logo.png.asset.json";
import { VXWatermark } from "@/components/SiteChrome";
import { pillars } from "@/lib/pillars";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VX | Global Summits & Conferences" },
      { name: "description", content: "VX organises global summits and conferences across tech, business, innovation, art & culture and fashion. Next summit: Manchester, 10 December 2026." },
      { property: "og:title", content: "VX | Global Summits & Conferences" },
      { property: "og:description", content: "A global tech conference platform reaching every part of the world, from Africa to the UK and beyond." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const formats = [
  { icon: Mic, t: "Tech Summits", d: "Flagship keynotes from the leaders shaping AI, fintech and emerging tech." },
  { icon: Presentation, t: "Conferences", d: "Programmes, panels and workshops across our five pillars." },
  { icon: Users, t: "Expos & Pitches", d: "Startups demo products and pitch to investors on stage." },
  { icon: Radio, t: "Social & Media", d: "Live coverage, interviews and stories across our social channels." },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate -mt-px overflow-hidden">
        <video src={heroVideo.url} poster={hero} autoPlay muted loop playsInline aria-label="Keynote at a VX tech summit" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/60 to-background/20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/80 to-transparent" />
        <div className="mx-auto flex min-h-[86vh] max-w-7xl flex-col justify-end px-6 pb-16 pt-28">
          <p className="eyebrow mb-6 inline-flex items-center gap-3 text-accent">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" /> Global summits & conferences
          </p>
          <h1 className="animate-rise font-display-x max-w-5xl text-[2.9rem] sm:text-7xl lg:text-[6.2rem]">
            <img src={logo.url} alt="VX" className="mb-4 h-12 w-auto sm:h-20 lg:h-24" />
            Summits & <span className="serif-accent text-accent">Conferences.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/80">
            Where technology meets business, innovation, art and fashion. A global platform bringing innovators,
            founders, investors and creators together, from Africa to the United Kingdom and beyond.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/about" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-medium text-primary-foreground hover:opacity-90">
              Register interest <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/about" className="inline-flex items-center gap-2 rounded-full border border-foreground/25 px-6 py-3.5 font-medium backdrop-blur hover:bg-foreground/10">
              Partner with VX
            </Link>
          </div>
        </div>
      </section>

      {/* Formats */}
      <section className="border-y border-border bg-card/50">
        <div className="mx-auto grid max-w-7xl sm:grid-cols-2 lg:grid-cols-4">
          {formats.map(({ icon: Icon, t, d }) => (
            <div key={t} className="border-border p-8 max-lg:border-b sm:odd:border-r lg:border-r lg:last:border-r-0">
              <Icon className="h-6 w-6 text-accent" />
              <p className="mt-5 text-lg font-semibold tracking-tight">{t}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming */}
      <section id="summit" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-20 md:py-28">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-4 text-primary">Upcoming</p>
            <h2 className="font-display-x text-4xl md:text-6xl">Our <span className="serif-accent">events</span></h2>
          </div>
          <p className="max-w-sm text-muted-foreground">Dates and venues are announced first on our social channels.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-5">
          <article className="group relative overflow-hidden rounded-sm border border-border lg:col-span-3">
            <img src={expo} alt="VX Tech Summit expo" loading="lazy" className="img-zoom aspect-[16/10] h-full w-full object-cover" />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink via-ink/40 to-transparent p-8">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="eyebrow w-fit rounded-full bg-primary px-3 py-1 text-primary-foreground">Flagship</span>
                <span className="eyebrow w-fit rounded-full border border-foreground/30 px-3 py-1 text-foreground/85 backdrop-blur">Manchester, UK · 10 December 2026 · Live</span>
              </div>
              <h3 className="font-display-x text-3xl md:text-5xl">VX Tech Summit</h3>
              <p className="mt-2 max-w-lg text-foreground/75">
                Building Trust in an AI-Driven World. Exploring AI governance, responsible innovation, ethics and
                regulatory frameworks for the safe, transparent and accountable development of artificial
                intelligence across sectors.
              </p>
            </div>
          </article>
          <div className="grid gap-6 lg:col-span-2">
            {[
              { img: pitch, t: "VX Innovation Conference", d: "Pitches, research & policy. Dates to be announced." },
              { img: networking, t: "VX Business & Investor Forum", d: "Founders and investors. Dates to be announced." },
            ].map((e) => (
              <article key={e.t} className="group relative overflow-hidden rounded-sm border border-border">
                <img src={e.img} alt={e.t} loading="lazy" className="img-zoom aspect-[16/9] w-full object-cover" />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink via-ink/30 to-transparent p-6">
                  <h3 className="text-2xl font-semibold tracking-tight">{e.t}</h3>
                  <p className="mt-1 text-sm text-foreground/70">{e.d}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="bg-ink py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow mb-4 text-primary">Programme tracks</p>
              <h2 className="font-display-x text-4xl md:text-6xl">Five pillars, <span className="serif-accent">one</span> stage.</h2>
            </div>
            <p className="max-w-sm text-muted-foreground">Our programme brings together five areas of expertise, connecting technology with business and creative practice.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-6">
            {pillars.map((p, i) => (
              <Link key={p.slug} to="/pillars/$slug" params={{ slug: p.slug }} className={`group relative overflow-hidden rounded-sm ${i < 2 ? "md:col-span-3" : "md:col-span-2"}`}>
                <img src={p.image} alt={p.name} loading="lazy" className="img-zoom aspect-[4/3] w-full object-cover" />
                <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-ink/95 via-ink/30 to-transparent p-6">
                  <span className="flex justify-between text-sm text-foreground/70">
                    0{i + 1} <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <div>
                    <h3 className="font-display-x text-3xl md:text-4xl">{p.name}</h3>
                    <p className="mt-1 text-foreground/75">{p.tagline}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Social / why */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <img src={networking} alt="Networking at a VX conference" loading="lazy" className="aspect-[4/3] w-full rounded-sm object-cover" />
        <div>
          <p className="eyebrow mb-4 text-primary">Global outreach</p>
          <h2 className="font-display-x text-4xl md:text-5xl">One stage, <span className="serif-accent text-accent">every</span> part of the world.</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            VX is a global conference platform. Our summits and conferences reach audiences across Africa, the United
            Kingdom and every region in between, connecting local talent with worldwide conversations. Between events,
            we share interviews, updates and discussions on social media.
          </p>
          <ul className="mt-8 divide-y divide-border border-y border-border">
            {[["Showcase", "Launch products and emerging technology"], ["Connect", "Meet investors, partners and policymakers"], ["Follow", "Live coverage across our social channels"]].map(([t, d]) => (
              <li key={t} className="flex items-baseline justify-between gap-6 py-4">
                <span className="font-medium">{t}</span>
                <span className="text-right text-sm text-muted-foreground">{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Brand watermark */}
      <section className="relative isolate overflow-hidden border-y border-border bg-ink py-24 md:py-32">
        <VXWatermark className="vx-watermark absolute left-1/2 top-1/2 h-[125%] w-auto -translate-x-1/2 -translate-y-1/2" />
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <p className="eyebrow mb-6 text-primary">Vision · Experience · Expectation · Expression</p>
          <h2 className="font-display-x text-[2.4rem] sm:text-5xl md:text-7xl">
            A meeting place for <span className="serif-accent text-accent">technology</span> and ideas.
          </h2>
        </div>
      </section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden border-t border-border">
        <video src={heroVideo.url} poster={hero} autoPlay muted loop playsInline aria-hidden className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background to-background/40" />
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <h2 className="font-display-x max-w-3xl text-4xl md:text-7xl">Speak. Exhibit. <span className="serif-accent text-accent">Partner.</span></h2>
          <p className="mt-6 max-w-xl text-lg text-foreground/75">Be part of the next VX tech summit.</p>
          <Link to="/about" className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-medium text-primary-foreground hover:opacity-90">
            Get involved <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
