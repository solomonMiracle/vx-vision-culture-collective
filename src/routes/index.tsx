import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Mic, Presentation, Users, Radio } from "lucide-react";
import heroPhoto from "@/assets/photos/keynote_arena.jpg.asset.json";
import heroVideo from "@/assets/events/hero-summit.mp4.asset.json";
import audiencePhoto from "@/assets/photos/conference_audience.jpg.asset.json";
import micPhoto from "@/assets/photos/stage_microphone.jpg.asset.json";
import workspacePhoto from "@/assets/photos/innovation_workspace.jpg.asset.json";
import businessPhoto from "@/assets/photos/business_session.jpg.asset.json";
import { speakers } from "@/lib/speakers";
import logo from "@/assets/vx-logo.png.asset.json";
import miraclePhoto from "@/assets/miracle_agholor.png.asset.json";
import michaelPhoto from "@/assets/michael_ejim.jpg.asset.json";
import oluchiPhoto from "@/assets/oluchi_imoh.jpg.asset.json";
import miriamPhoto from "@/assets/miriam_ejim.jpg.asset.json";
import sundayPhoto from "@/assets/sunday_ekpo.jpg.asset.json";
import { VXWatermark } from "@/components/SiteChrome";
import { MeaningLine } from "@/components/MeaningLine";
import { pillars } from "@/lib/pillars";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { EVENTBRITE_URL } from "@/lib/links";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VX | Tech & Business Summits and Conferences" },
      { name: "description", content: "VX organises global tech and business summits and conferences across innovation, art & culture and fashion. Next summit: Manchester, 10 December 2026." },
      { property: "og:title", content: "VX | Tech & Business Summits and Conferences" },
      { property: "og:description", content: "A global tech and business conference platform reaching every part of the world, from Africa to the UK and beyond." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const hero = heroPhoto.url;
const expo = audiencePhoto.url;
const pitch = micPhoto.url;
const networking = workspacePhoto.url;
const social = businessPhoto.url;

const stats = [
  { v: "3", l: "Continents in our network" },
  { v: "5", l: "Programme pillars" },
  { v: "20+", l: "Keynote voices and technical supporters" },
  { v: "1", l: "Global stage, Manchester 2026" },
];

const formats = [
  { icon: Mic, t: "Tech & Business Summits", d: "Flagship keynotes from the leaders shaping AI, fintech and emerging tech." },
  { icon: Presentation, t: "Conferences", d: "Programmes, panels and workshops across our five pillars." },
  { icon: Users, t: "Expos & Pitches", d: "Startups demo products and pitch to investors on stage." },
  { icon: Radio, t: "Social & Media", d: "Live coverage, interviews and stories across our social channels." },
];

const attendees = [
  { t: "Founders & startups", d: "Showcase products, meet investors and find partners." },
  { t: "Investors & venture capital", d: "Meet vetted founders and track emerging sectors." },
  { t: "Technology & business leaders", d: "Exchange ideas on AI, innovation and growth." },
  { t: "Policymakers & regulators", d: "Shape the conversations on governance and trust." },
  { t: "Researchers & academics", d: "Present work and connect research with industry." },
  { t: "Creatives & fashion houses", d: "Explore where technology meets art, culture and fashion." },
];

const leadership = [
  { name: "Miracle Agholor", role: "Chair", photo: miraclePhoto.url },
  { name: "Michael Ejim", role: "Vice Chair", photo: michaelPhoto.url },
  { name: "Oluchi Imoh", role: "General Secretary", photo: oluchiPhoto.url },
  { name: "Miriam Ejim", role: "Finance Director", photo: miriamPhoto.url },
  { name: "Dr. Sunday Ekpo", role: "Partnerships Lead & Strategic Advisor", photo: sundayPhoto.url },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate -mt-px overflow-hidden">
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
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/60 to-background/20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/80 to-transparent" />
        <div className="mx-auto flex min-h-[min(760px,78svh)] max-w-7xl flex-col justify-end px-6 pb-10 pt-16 sm:pb-16 sm:pt-28">
          <h1 className="animate-rise flex items-start gap-3 sm:gap-4">
            <img src={logo.url} alt="VX" className="h-14 w-auto sm:h-20 lg:h-24" />
            <sup className="font-display-x top-0 pt-1 text-sm uppercase tracking-[0.18em] text-foreground sm:pt-2 sm:text-lg lg:text-xl">
              Tech & Business <span className="text-accent">Summit</span>
            </sup>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground/80 sm:text-lg">
            Where technology and business meet innovation, art and fashion. A global platform bringing innovators,
            founders, investors and creators together, from Africa to the United Kingdom and beyond.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 rounded-sm px-4 sm:px-8"><Link to="/about">Register interest <ArrowRight /></Link></Button>
            <Button asChild variant="outline" size="lg" className="h-12 rounded-sm bg-transparent px-4 sm:px-8"><Link to="/about">Partner with VX <ArrowUpRight /></Link></Button>
          </div>
        </div>
        {/* Date and venue strip, in the spirit of the big summit homepages. */}
        <div className="relative border-t border-border/60 bg-primary text-primary-foreground">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-1 px-6 py-3.5 font-mono text-[0.7rem] uppercase tracking-wider">
            <span>10 December 2026</span>
            <span aria-hidden>·</span>
            <span>Manchester, UK</span>
            <span aria-hidden className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">Building Trust in an AI Driven World</span>
          </div>
        </div>
      </section>

      {/* Formats */}
      <section className="mx-auto max-w-7xl px-6 pt-16 md:pt-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {formats.map(({ icon: Icon, t, d }, i) => (
            <div key={t} className={`editorial-card group flex min-h-64 flex-col p-7 transition-colors hover:bg-card md:p-9 ${i === 0 ? "relative isolate overflow-hidden lg:col-span-2 lg:row-span-2" : i === 3 ? "lg:col-span-2" : ""}`}>
              {i === 0 && (<><img src={pitch} alt="" aria-hidden loading="lazy" className="img-zoom absolute inset-0 -z-10 h-full w-full object-cover" /><div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/20" /></>)}<div className="flex items-start justify-between"><span className="font-mono text-xs text-accent">0{i + 1}</span><Icon className="h-5 w-5 text-foreground/70 transition-colors group-hover:text-accent" strokeWidth={1.5} /></div>
              <h2 className={`mt-auto pt-12 font-display-x ${i === 0 ? "text-4xl md:text-5xl" : "text-2xl"}`}>{t}</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Key figures */}
      <section className="mx-auto max-w-7xl px-6 pt-16 md:pt-20">
        <dl className="grid grid-cols-2 gap-px border border-border bg-border lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l} className="bg-background p-6 md:p-8">
              <dt className="sr-only">{s.l}</dt>
              <dd className="font-display-hero text-4xl text-accent md:text-6xl">{s.v}</dd>
              <dd className="mt-2 text-sm text-muted-foreground">{s.l}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Upcoming */}
      <section id="summit" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-20 md:py-24">
        <SectionHeading number="01" label="Upcoming events" title={<>Our next <span className="text-accent">gathering.</span></>} description="Dates and venues are announced first on our social channels." />
        <div className="grid gap-5 md:grid-cols-6">
          <a href={EVENTBRITE_URL} target="_blank" rel="noopener noreferrer" className="group relative overflow-hidden rounded-sm border border-border md:col-span-6">
            <img src={expo} alt="VX Tech and Business Summit expo" loading="lazy" className="img-zoom aspect-[4/5] w-full object-cover sm:aspect-[16/8]" />
            <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-ink/95 via-ink/40 to-transparent p-6 md:p-10">
              <span className="flex items-start justify-between">
                <span className="event-status"><span className="h-1.5 w-1.5 rounded-full bg-primary" />Flagship summit · Live</span>
                <ArrowUpRight className="h-6 w-6 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
              <div className="max-w-2xl">
                <p className="font-mono text-xs text-accent">01 · Manchester, UK · 10 December 2026</p>
                <h3 className="mt-3 font-display-x text-3xl md:text-5xl">VX Tech & Business Summit</h3>
                <p className="mt-3 text-lg font-medium">Building Trust in an AI Driven World</p>
                <p className="mt-2 hidden text-sm leading-relaxed text-foreground/75 sm:block">Exploring AI governance, responsible innovation, ethics and regulatory frameworks for the safe, transparent and accountable development of artificial intelligence across sectors.</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent">Register on Eventbrite <ArrowUpRight className="h-4 w-4" /></span>
              </div>
            </div>
          </a>
          {[
            { img: pitch, t: "VX Innovation Conference", d: "Pitches, research & policy" },
            { img: networking, t: "VX Business & Investor Forum", d: "Founders and investors" },
          ].map((e, i) => (
            <article key={e.t} className="group relative overflow-hidden rounded-sm border border-border md:col-span-3">
              <img src={e.img} alt={e.t} loading="lazy" className="img-zoom aspect-[4/3] w-full object-cover" />
              <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-ink/95 via-ink/30 to-transparent p-6">
                <span className="font-mono text-xs text-foreground/70">0{i + 2} · Dates to be announced</span>
                <div><h3 className="font-display-x text-2xl md:text-3xl">{e.t}</h3><p className="mt-1 text-sm text-accent">{e.d}</p></div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Keynote voices */}
      <section id="speakers" className="border-t border-border py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading number="02" label="Keynote voices" title={<>Our big names and <span className="text-accent">technical supporters.</span></>} description="Founders, industry leaders and world renowned professors from the ASSET Conference network who stand behind VX and its stage." />
          <div className="grid grid-cols-2 gap-px border border-border bg-border md:grid-cols-3 lg:grid-cols-4">
            {speakers.map((s) => (
              <article key={s.name} className="group flex flex-col bg-background">
                <div className="overflow-hidden">
                  <img src={s.photo} alt={s.name} loading="lazy" className="img-zoom aspect-square w-full object-cover object-top grayscale transition duration-500 group-hover:grayscale-0" />
                </div>
                <div className="flex flex-1 flex-col p-4 md:p-5">
                  <h3 className="font-display-x text-base md:text-lg">{s.name}</h3>
                  <p className="mt-1 text-xs font-medium text-accent md:text-sm">{s.title}</p>
                  <p className="text-xs text-foreground/70 md:text-sm">{s.org}</p>
                  <p className="mt-3 hidden text-sm leading-relaxed text-muted-foreground sm:block">{s.bio}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">With thanks to the <a href="https://assetgrp.org/" target="_blank" rel="noopener noreferrer" className="text-accent underline-offset-4 hover:underline">ASSET Conference</a> community.</p>
        </div>
      </section>

      {/* Pillars */}
      <section className="border-y border-border bg-ink py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading number="03" label="Programme tracks" title={<>Five pillars. <span className="text-accent">One stage.</span></>} description="Our programme brings together five areas of expertise, connecting technology with business and creative practice." />
          <div className="grid gap-5 md:grid-cols-6">
            {pillars.map((p, i) => (
              <Link key={p.slug} to="/pillars/$slug" params={{ slug: p.slug }} className={`group relative overflow-hidden rounded-sm border border-border ${i < 2 ? "md:col-span-3" : "md:col-span-2"}`}>
                <img src={p.image} alt={p.name} loading="lazy" className="img-zoom aspect-[4/3] w-full object-cover" />
                <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-ink/95 via-ink/30 to-transparent p-6">
                  <span className="flex items-start justify-between font-mono text-xs text-foreground/70">
                    0{i + 1} <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <div>
                    <h3 className="font-display-x text-3xl md:text-4xl">{p.name}</h3>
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
        <SectionHeading number="04" label="Who should attend" title={<>Built for the people <span className="text-accent">shaping what comes next.</span></>} description="Every VX gathering is curated for senior conversations across technology, business and the creative industries." />
        <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {attendees.map((a, i) => (
            <div key={a.t} className="bg-background p-7 transition-colors hover:bg-card md:p-8">
              <p className="font-mono text-xs text-accent">0{i + 1}</p>
              <h3 className="mt-4 font-display-x text-xl">{a.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership teaser */}
      <section className="border-t border-border py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading number="05" label="The team" title={<>The people behind <span className="text-accent">the stage.</span></>} description="Leadership, publicity, technology and events teams working across the United Kingdom and Africa." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {leadership.map((m, i) => (
              <Link key={m.name} to="/team" className="group relative overflow-hidden rounded-sm border border-border">
                <img src={m.photo} alt={m.name} loading="lazy" className="img-zoom aspect-[4/5] w-full object-cover object-top" />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/95 via-ink/30 to-transparent p-5">
                  <p className="font-mono text-xs text-accent">0{i + 1}</p>
                  <h3 className="mt-1 font-display-x text-xl">{m.name}</h3>
                  <p className="text-sm text-foreground/75">{m.role}</p>
                </div>
              </Link>
            ))}
          </div>
          <Link to="/team" className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
            Meet the full team <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Social / why */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <img src={social} alt="Presentation and discussion at a VX session" loading="lazy" className="aspect-[4/3] w-full rounded-sm object-cover" />
        <div>
          <p className="section-label mb-5"><span className="text-accent">06</span>Global outreach</p>
          <h2 className="font-display-x text-4xl md:text-5xl">One stage, <span className="text-accent">every</span> part of the world.</h2>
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
          <MeaningLine className="mb-6 text-2xl sm:text-3xl md:text-4xl" />
          <h2 className="font-display-hero text-[2.4rem] sm:text-5xl md:text-7xl">
            A meeting place for <span className="text-accent">technology</span> and ideas.
          </h2>
        </div>
      </section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden border-t border-border">
        <img src={expo} alt="" aria-hidden className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background to-background/40" />
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <h2 className="font-display-hero max-w-3xl text-4xl md:text-7xl">Speak. Exhibit. <span className="text-accent">Partner.</span></h2>
          <p className="mt-6 max-w-xl text-lg text-foreground/75">Be part of the next VX Tech & Business Summit.</p>
          <Button asChild size="lg" className="mt-10 h-12 rounded-sm"><Link to="/about">Get involved <ArrowRight /></Link></Button>
        </div>
      </section>
    </>
  );
}
