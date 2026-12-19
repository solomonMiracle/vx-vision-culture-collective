import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Presentation,
  Users,
  Radio,
  ChevronRight,
} from "lucide-react";
import heroPhoto from "@/assets/photos/keynote_arena.jpg.asset.json";
import heroVideo from "@/assets/events/hero-summit.mp4.asset.json";
import businessPhoto from "@/assets/photos/business_session.jpg.asset.json";
import engineeringPhoto from "@/assets/photos/engineering-workstation.jpg.asset.json";
import roboticsPhoto from "@/assets/photos/robotics-demonstration.jpg.asset.json";
import keynotePhoto from "@/assets/photos/tech_keynote.jpg.asset.json";
import { VXWatermark } from "@/components/SiteChrome";
import { MeaningLine } from "@/components/MeaningLine";
import { pillars } from "@/lib/pillars";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { homepageHighlights } from "@/lib/highlights";
import { HighlightPhoto } from "@/components/HighlightPhoto";
import { DispatchCard } from "@/components/DispatchCard";
import { destinations, dispatches, nextEdition } from "@/lib/platform";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "VX | International Tech Conferences & Business Summits" },
      {
        name: "description",
        content:
          "VX International Tech Conferences and Business Summits (VX Summit) brings technology, business, innovation, art and culture, and fashion leaders together. VX 2027 is in planning. Explore highlights from our Manchester conference and partner with us.",
      },
      { property: "og:title", content: "VX | International Tech Conferences & Business Summits" },
      {
        property: "og:description",
        content:
          "VX International Tech Conferences and Business Summits (VX Summit) brings technology, business, innovation, art and culture, and fashion leaders together. VX 2027 is in planning. Explore highlights from our Manchester conference and partner with us.",
      },
      {
        name: "keywords",
        content:
          "VX, VX Summit, VXSummit, VX International Tech Conferences and Business Summits, tech conferences, business summits, tech conference UK, VX 2027, tech conference sponsorship, Manchester tech conference, Miracle Agholor, Michael Ejim, Sunday Ekpo",
      },
      { name: "twitter:title", content: "VX | International Tech Conferences & Business Summits" },
      {
        name: "twitter:description",
        content:
          "VX International Tech Conferences and Business Summits (VX Summit) brings technology, business, innovation, art and culture, and fashion leaders together. VX 2027 is in planning. Explore highlights from our Manchester conference and partner with us.",
      },
      { property: "og:url", content: "https://vxsummit.com/" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://vxsummit.com/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": "https://vxsummit.com/#website",
              name: "VX International Tech Conferences and Business Summits",
              alternateName: [
                "VX",
                "VX Summit",
                "VXSummit",
                "VX Tech Conferences",
                "VX Business Summits",
                "VX Tech Conferences and Business Summits",
              ],
              url: "https://vxsummit.com/",
              publisher: { "@id": "https://vxsummit.com/#organization" },
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

const hero = heroPhoto.url;
const expo = engineeringPhoto.url;
const pitch = roboticsPhoto.url;
const networking = businessPhoto.url;
const social = engineeringPhoto.url;

const formats = [
  {
    image: pitch,
    icon: Cpu,
    t: "Tech Conferences",
    d: "Flagship keynotes and demonstrations from the leaders shaping AI, robotics, fintech and emerging technology.",
  },
  {
    image: networking,
    icon: Presentation,
    t: "Business Summits",
    d: "Founders, investors and business leaders turning bold ideas into enterprise, partnerships and growth.",
  },
  {
    image: expo,
    icon: Users,
    t: "Expos & Pitches",
    d: "Startups demo products and pitch to investors on stage.",
  },
  {
    image: keynotePhoto.url,
    icon: Radio,
    t: "Social & Media",
    d: "Live coverage, interviews and stories across our social channels.",
  },
];

const attendees = [
  { t: "Founders & startups", d: "Showcase products, meet investors and find partners." },
  { t: "Investors & venture capital", d: "Meet vetted founders and track emerging sectors." },
  { t: "Technology & business leaders", d: "Exchange ideas on AI, innovation and growth." },
  { t: "Policymakers & regulators", d: "Shape the conversations on governance and trust." },
  { t: "Researchers & academics", d: "Present work and connect research with industry." },
  {
    t: "Creatives & fashion houses",
    d: "Explore where technology meets art, culture and fashion.",
  },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="summit-hero relative isolate -mt-px overflow-hidden" aria-labelledby="summit-hero-title">
        <video
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          src={heroVideo.url}
          poster={hero}
          autoPlay
          muted
          loop
          playsInline
          aria-label="Audience under stage lights at a technology summit"
        />
        <div className="summit-hero-scrim absolute inset-0 -z-10" />
        <div className="summit-hero-layout mx-auto flex max-w-7xl flex-col justify-end px-6 sm:px-10 lg:px-6">
          <div className="summit-hero-copy max-w-5xl">
            <div className="mb-7 flex items-center gap-3 sm:mb-9">
              <span className="h-2 w-2 bg-primary" aria-hidden />
              <p className="text-sm font-medium text-foreground sm:text-base">VX International</p>
              <span className="h-px w-12 bg-foreground/40" aria-hidden />
            </div>
            <h1 id="summit-hero-title" className="summit-hero-title font-hero">
              <span className="block">Tech</span>
              <span className="block">conferences.</span>
              <span className="summit-hero-accent mt-3 block font-serif font-normal normal-case italic text-accent sm:mt-4">
                &amp; business summits.
              </span>
            </h1>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-foreground/80 sm:mt-8 sm:max-w-md sm:text-base">
              Connecting ideas, people and opportunity across borders.
            </p>
          </div>
          <a
            href="#vx2027"
            aria-label="See what is planned for VX 2027"
            className="group mt-9 flex items-center justify-between gap-5 border-t border-foreground/30 py-5 text-foreground transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:mt-12 sm:py-6"
          >
            <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center sm:gap-8">
              <span className="eyebrow text-accent">{nextEdition.name} · {nextEdition.status}</span>
              <span className="text-sm font-medium sm:text-base">Date and location to be announced</span>
            </div>
            <span className="flex shrink-0 items-center gap-4">
              <span className="hidden text-sm text-foreground/70 md:block">See what is next</span>
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-foreground/40 transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
                <ArrowDown className="blink-down h-5 w-5" aria-hidden />
              </span>
            </span>
          </a>
        </div>
      </section>

      {/* Formats */}
      <section className="mx-auto max-w-7xl px-6 pt-16 md:pt-20">
        <div className="mb-7 flex items-end justify-between gap-4 border-b border-border pb-5">
          <h2 className="font-display-x text-2xl sm:text-3xl">Ideas. Engineering. Enterprise.</h2>
          <span className="hidden font-mono text-xs text-accent sm:block">
            THE VX PLATFORM
          </span>
        </div>
        <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
          {formats.map(({ image, icon: Icon, t, d }, i) => (
            <div
              key={t}
              className={`fm-teeth group w-[82%] shrink-0 snap-start overflow-hidden sm:w-[45%] lg:w-auto ${i % 2 === 0 ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"}`}
            >
              <img
                src={image}
                alt={
                  t === "Tech Conferences"
                    ? "Humanoid robot demonstration"
                    : t === "Expos & Pitches"
                      ? "Engineer working on an automated production system"
                      : t
                }
                loading="lazy"
                className="img-zoom aspect-[16/9] w-full object-cover"
              />
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-xs opacity-80">0{i + 1}</span>
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <h3 className="mt-4 font-display-hero text-2xl uppercase">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed opacity-90">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Global stage */}
      <section className="pt-16 md:pt-20" aria-label="Where VX is going">
        <div className="tech-marquee relative overflow-hidden border-y border-border bg-ink">
          <div className="tech-marquee-track flex w-max">
            {[...destinations, ...destinations].map((d, i) => (
              <div
                key={i}
                aria-hidden={i >= destinations.length}
                className="flex items-center gap-5 border-r border-border px-8 py-7 md:px-12"
              >
                <span className="font-mono text-[0.65rem] text-accent">
                  [{String((i % destinations.length) + 1).padStart(2, "0")}]
                </span>
                <span className="font-display-hero text-3xl uppercase text-foreground md:text-4xl">{d.place}</span>
                <span className="font-mono text-xs uppercase leading-snug tracking-wider text-muted-foreground">
                  {d.country}
                  <span className="block text-primary">{d.status}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Next edition */}
      <section id="vx2027" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-20 md:py-24">
        <SectionHeading
          number="01"
          label={nextEdition.status}
          title={<>{nextEdition.name}. <span className="text-accent">The next stage.</span></>}
          description="After Manchester, VX moves on. Sponsors, exhibitors and speakers who join early help shape the next edition."
        />
        <div className="grid gap-5 md:grid-cols-3">
          <div className="fm-teeth bg-primary p-6 text-primary-foreground sm:p-8">
            <p className="font-mono text-xs uppercase tracking-wider opacity-80">Date</p>
            <p className="mt-4 font-display-hero text-3xl uppercase">{nextEdition.date}</p>
            <p className="mt-3 text-sm opacity-90">We will share it here soon.</p>
          </div>
          <div className="fm-teeth bg-accent p-6 text-accent-foreground sm:p-8">
            <p className="font-mono text-xs uppercase tracking-wider opacity-80">Location</p>
            <p className="mt-4 font-display-hero text-3xl uppercase">{nextEdition.location}</p>
            <p className="mt-3 text-sm opacity-90">{nextEdition.consideration}.</p>
          </div>
          <div className="editorial-card flex flex-col justify-between p-6 sm:p-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-accent">Take part</p>
              <p className="mt-4 font-display-x text-2xl">Sponsor, exhibit or speak at {nextEdition.name}.</p>
            </div>
            <Button asChild className="mt-6 w-fit rounded-sm">
              <Link to="/partners">Partner with VX <ArrowRight /></Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-ink py-20 md:py-24" aria-label="Conference highlights">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading number="02" label="Manchester 2026" title={<>Ideas and <span className="text-accent">recognition.</span></>} description="Keynote addresses, distinguished recognition and Visible by Design from the VX International Tech Conference UK." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{homepageHighlights.map(photo => <HighlightPhoto key={photo.id} photo={photo} />)}</div>
          <Button asChild variant="outline" className="mt-8 rounded-sm"><Link to="/highlights">View all conference highlights <ArrowRight /></Link></Button>
        </div>
      </section>

      {/* Contributor dispatches */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24" aria-label="VX dispatches">
        <SectionHeading number="03" label="VX dispatches" title={<>Voices that <span className="text-accent">shaped the stage.</span></>} description="Contributions to our Manchester conference, and a first look at the VX podcast." />
        <div className="grid gap-5 md:grid-cols-2">
          {dispatches.map((dispatch, index) => <DispatchCard key={dispatch.id} dispatch={dispatch} issue={index + 1} />)}
        </div>
        <Link to="/insights" className="mt-8 flex w-fit items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-foreground">
          Read VX Insights <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      {/* Pillars */}
      <section className="border-y border-border bg-ink py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            number="04"
            label="Programme tracks"
            title={
              <>
                Five pillars. <span className="text-accent">One stage.</span>
              </>
            }
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p, i) => (
              <Link
                key={p.slug}
                to="/pillars/$slug"
                params={{ slug: p.slug }}
                className={`editorial-card group overflow-hidden ${i === 0 ? "lg:col-span-2" : ""}`}
              >
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className={`img-zoom w-full object-cover ${i === 0 ? "aspect-[4/3] lg:aspect-[2/1]" : "aspect-[4/3]"}`}
                />
                <div className="flex flex-col justify-between p-6">
                  <span className="flex items-start justify-between font-mono text-xs text-foreground/70">
                    0{i + 1}{" "}
                    <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <div>
                    <h3 className="mt-4 font-display-x text-3xl">{p.name}</h3>
                    <p className="mt-1 text-sm text-accent">{p.tagline}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Who should attend */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <SectionHeading
          number="05"
          label="Who takes part"
          title={
            <>
              People <span className="text-accent">shaping what comes next.</span>
            </>
          }
        />
        <ul className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {attendees.map((a) => (
            <li key={a.t} className="flex gap-4">
              <ChevronRight className="mt-1 h-6 w-6 shrink-0 text-primary" strokeWidth={2.5} />
              <div>
                <h3 className="font-display-x text-xl">{a.t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{a.d}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Social / why */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <img
          src={social}
          alt="Engineer developing an automated industrial system"
          loading="lazy"
          className="aspect-[4/3] w-full rounded-sm object-cover"
        />
        <div>
          <p className="section-label mb-5">
            <span className="text-accent">06</span>Global outreach
          </p>
          <h2 className="font-display-x text-4xl md:text-5xl">
            Opportunity <span className="text-accent">without borders.</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            From the United Kingdom to Nigeria, China, Japan and beyond, we open international
            conversations to emerging innovators and connect local expertise with wider markets
            and collaborators.
          </p>
          <ul className="mt-8 divide-y divide-border border-y border-border">
            {[
              ["Showcase", "Launch products and emerging technology"],
              ["Connect", "Meet investors, partners and policymakers"],
              ["Follow", "Live coverage across our social channels"],
            ].map(([t, d]) => (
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
          <MeaningLine className="mb-6 text-2xl sm:text-3xl md:text-4xl" />
          <h2 className="font-display-hero text-[2.4rem] sm:text-5xl md:text-7xl">
            A meeting place for <span className="text-accent">technology</span> and ideas.
          </h2>
        </div>
      </section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden border-t border-border">
        <img
          src={expo}
          alt=""
          aria-hidden
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background to-background/40" />
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <h2 className="font-display-hero max-w-3xl text-4xl md:text-7xl">
            Speak. Exhibit. <span className="text-accent">Partner.</span>
          </h2>
          <Button asChild size="lg" className="mt-10 h-12 rounded-sm">
            <Link to="/partners">
              Partner with VX <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
