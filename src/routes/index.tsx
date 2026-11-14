import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Cpu, Presentation, Users, Radio, Download } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import heroPhoto from "@/assets/photos/keynote_arena.jpg.asset.json";
import heroVideo from "@/assets/events/hero-summit.mp4.asset.json";
import audiencePhoto from "@/assets/photos/conference_audience.jpg.asset.json";
import engineeringExpo from "@/assets/photos/engineering_expo.jpg";
import roboticsLab from "@/assets/photos/robotics_lab.jpg";
import businessPhoto from "@/assets/photos/business_session.jpg.asset.json";
import logo from "@/assets/vx-logo.png.asset.json";
import flyer from "@/assets/vx-tech-conference-flyer.jpg.asset.json";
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
const expo = engineeringExpo;
const pitch = roboticsLab;
const networking = businessPhoto.url;
const social = businessPhoto.url;

const stats = [
  { v: "3", l: "Continents in our network" },
  { v: "5", l: "Programme pillars" },
  { v: "1", l: "Global stage, Manchester 2026" },
];

const formats = [
  { image: expo, icon: Cpu, t: "Tech Conferences", d: "Flagship keynotes and demonstrations from the leaders shaping AI, robotics, fintech and emerging technology." },
  { image: networking, icon: Presentation, t: "Business Summits", d: "Founders, investors and business leaders turning bold ideas into enterprise, partnerships and growth." },
  { image: pitch, icon: Users, t: "Expos & Pitches", d: "Startups demo products and pitch to investors on stage." },
  { image: audiencePhoto.url, icon: Radio, t: "Social & Media", d: "Live coverage, interviews and stories across our social channels." },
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
  { name: "Dr. Sunday Ekpo", role: "Partnerships Lead & Strategic Director", photo: sundayPhoto.url },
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
          <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
            <div>
              <h1 className="animate-rise flex items-start gap-3 sm:gap-4">
                <img src={logo.url} alt="VX" className="h-14 w-auto sm:h-20 lg:h-24" />
                <sup className="font-display-x top-0 pt-1 text-sm uppercase tracking-[0.18em] text-foreground sm:pt-2 sm:text-lg lg:text-xl">
                  Tech Conferences & <span className="text-accent">Business Summits</span>
                </sup>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground/80 sm:text-lg">
                A globally recognised technology and innovation platform bringing together innovators, entrepreneurs,
                researchers, technology leaders, investors, businesses and policymakers, from Africa to the United Kingdom
                and beyond.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" className="h-12 rounded-sm px-4 sm:px-8"><Link to="/about">Register interest <ArrowRight /></Link></Button>
                <Button asChild variant="outline" size="lg" className="h-12 rounded-sm bg-transparent px-4 sm:px-8"><Link to="/about">Partner with VX <ArrowUpRight /></Link></Button>
              </div>
            </div>

            {/* Upcoming summit card */}
            <a
              href="#summit"
              aria-label="Scroll down to the VX Tech Conference flyer section"
              className="group block w-full max-w-sm rounded-sm bg-ink/25 p-6 backdrop-blur-sm sm:p-7 lg:w-80"
            >
              <p className="flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-accent">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                Coming soon
              </p>
              <p className="mt-4 font-display-x text-2xl leading-snug sm:text-3xl">
                VX Tech Conference
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Manchester · Live · <span className="text-foreground">10 December 2026</span>
              </p>
              <p className="mt-6 flex items-center gap-3 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-muted-foreground transition-colors group-hover:text-foreground">
                Scroll down
                <ArrowDown className="blink-down h-4 w-4 text-accent" aria-hidden />
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* Formats */}
      <section className="mx-auto max-w-7xl px-6 pt-16 md:pt-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {formats.map(({ image, icon: Icon, t, d }, i) => (
            <div key={t} className={`editorial-card group relative isolate overflow-hidden flex min-h-64 flex-col p-7 md:p-9 ${i === 0 ? "lg:col-span-2 lg:row-span-2" : i === 3 ? "lg:col-span-2" : ""}`}>
              <img src={image} alt="" aria-hidden loading="lazy" className="img-zoom absolute inset-0 -z-10 h-full w-full object-cover" /><div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/10" /><div className="flex items-start justify-between"><span className="font-mono text-xs text-accent">0{i + 1}</span><Icon className="h-5 w-5 text-foreground/70 transition-colors group-hover:text-accent" strokeWidth={1.5} /></div>
              <h2 className={`mt-auto pt-12 font-display-x ${i === 0 ? "text-4xl md:text-5xl" : "text-2xl"}`}>{t}</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Key figures carousel */}
      <section className="pt-16 md:pt-20" aria-label="Key figures">
        <div className="tech-marquee relative overflow-hidden border-y border-border bg-ink">
          <div className="tech-marquee-track flex w-max">
            {[...stats, ...stats, ...stats, ...stats].map((s, i) => (
              <div key={i} aria-hidden={i >= stats.length} className="flex items-center gap-5 border-r border-border px-8 py-7 md:px-12">
                <span className="font-mono text-[0.65rem] text-accent">[{String((i % stats.length) + 1).padStart(2, "0")}]</span>
                <span className="font-display-hero text-4xl text-primary md:text-5xl">{s.v}</span>
                <span className="max-w-[11rem] font-mono text-xs uppercase leading-snug tracking-wider text-muted-foreground">{s.l}</span>
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming event gallery */}
      <section id="summit" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-20 md:py-24">
        <SectionHeading number="01" label="Upcoming events" title={<>Our upcoming <span className="text-accent">innovation tech summit.</span></>} description="Where ideas move beyond conversations into practical solutions." />
        <div className="grid items-start gap-8 md:grid-cols-3">
          <div className="min-w-0">
          <a href={EVENTBRITE_URL} target="_blank" rel="noopener noreferrer" className="editorial-card group relative isolate flex min-h-80 flex-col overflow-hidden p-6 sm:p-7">
            <img src={pitch} alt="" aria-hidden loading="lazy" className="img-zoom absolute inset-0 -z-10 h-full w-full object-cover opacity-40" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/80 to-ink/40" />
            <div className="flex items-start justify-between gap-4">
              <img src={logo.url} alt="VX" className="h-9 w-auto" />
              <span className="event-status bg-ink/80 text-foreground">Official flyer</span>
            </div>
            <img
              src={flyer.url}
              alt="Official flyer for the VX International Tech Conference UK, 10 December 2026, Manchester"
              loading="lazy"
              className="my-6 max-h-96 w-full flex-1 rounded-sm border border-foreground/20 object-contain"
            />
            <p className="font-mono text-xs text-muted-foreground">01 · Manchester · 10 December 2026</p>
            <h3 className="mt-3 font-display-x text-2xl sm:text-3xl">VX International Tech Conference UK</h3>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent">Register on Eventbrite <ArrowUpRight className="h-4 w-4" /></span>
          </a>
          <Button asChild variant="outline" size="lg" className="mt-4 w-full rounded-sm">
            <a href={flyer.url} download="VX-International-Tech-Conference-2026-Flyer.jpg"><Download /> Download flyer</a>
          </Button>
          </div>
          <div className="min-w-0 py-4 md:col-span-2 md:pl-6">
            <p className="eyebrow text-accent">Manchester · 10 December 2026</p>
            <h3 className="mt-3 font-display-x text-2xl sm:text-3xl">Join the conference</h3>
            <a href={EVENTBRITE_URL} target="_blank" rel="noopener noreferrer" aria-label="Eventbrite registration QR code" className="mt-6 block w-fit">
              <QRCodeSVG value={EVENTBRITE_URL} size={224} level="M" marginSize={4} title="Eventbrite registration for VX International Tech Conference 2026" className="h-56 w-56 max-w-full" />
            </a>
            <p className="mt-3 text-sm text-muted-foreground">Eventbrite registration</p>
            <Button asChild className="mt-5 rounded-sm">
              <a href={EVENTBRITE_URL} target="_blank" rel="noopener noreferrer">Register free <ArrowUpRight /></a>
            </Button>
          </div>
        </div>
        <p className="mt-6 text-sm text-muted-foreground">Registration is free. Secure your place on Eventbrite.</p>
      </section>

      {/* Pillars */}
      <section className="border-y border-border bg-ink py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading number="02" label="Programme tracks" title={<>Five pillars. <span className="text-accent">One stage.</span></>} description="Our programme brings together five areas of expertise, connecting technology with business and creative practice." />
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
        <SectionHeading number="03" label="Who should attend" title={<>Built for the people <span className="text-accent">shaping what comes next.</span></>} description="Every VX gathering is curated for senior conversations across technology, business and the creative industries." />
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
          <SectionHeading number="04" label="The team" title={<>The people behind <span className="text-accent">the stage.</span></>} description="Leadership, publicity, technology and events teams working across the United Kingdom and Africa." />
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
          <p className="section-label mb-5"><span className="text-accent">05</span>Global outreach</p>
          <h2 className="font-display-x text-4xl md:text-5xl">One stage, <span className="text-accent">every</span> part of the world.</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            VX is a global conference platform where people showcase emerging technologies, exchange knowledge, build
            partnerships, discover opportunities, launch products and influence the future of their industries. Our
            tech conferences and business summits reach audiences across Africa, the United Kingdom and every region
            in between, creating opportunities for emerging innovators and underrepresented technology ecosystems to
            join global conversations.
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
          <p className="mt-6 max-w-xl text-lg text-foreground/75">Be part of the next VX tech conferences and business summits.</p>
          <Button asChild size="lg" className="mt-10 h-12 rounded-sm"><Link to="/about">Get involved <ArrowRight /></Link></Button>
        </div>
      </section>
    </>
  );
}
