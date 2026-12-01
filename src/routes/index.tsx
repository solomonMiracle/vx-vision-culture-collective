import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Presentation,
  Users,
  Radio,
  Download,
  ChevronRight,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import heroPhoto from "@/assets/photos/keynote_arena.jpg.asset.json";
import heroVideo from "@/assets/events/hero-summit.mp4.asset.json";
import businessPhoto from "@/assets/photos/business_session.jpg.asset.json";
import engineeringPhoto from "@/assets/photos/engineering-workstation.jpg.asset.json";
import roboticsPhoto from "@/assets/photos/robotics-demonstration.jpg.asset.json";
import keynotePhoto from "@/assets/photos/tech_keynote.jpg.asset.json";
import logo from "@/assets/vx-logo.png.asset.json";
import flyer from "@/assets/vx-tech-conference-flyer.jpg.asset.json";
import bulletin from "@/assets/vx-conference-bulletin.pdf.asset.json";
import brochure from "@/assets/vx-conference-brochure.pdf.asset.json";
import miraclePhoto from "@/assets/miracle_agholor.png.asset.json";
import michaelPhoto from "@/assets/michael_ejim.jpg.asset.json";
import oluchiPhoto from "@/assets/oluchi_imoh.jpg.asset.json";
import miriamPhoto from "@/assets/miriam_ejim.jpg.asset.json";
import sundayPhoto from "@/assets/sunday_ekpo.jpg.asset.json";
import { VXWatermark } from "@/components/SiteChrome";
import { MeaningLine } from "@/components/MeaningLine";
import { pillars } from "@/lib/pillars";
import { programmeSpeakerCards } from "@/lib/conference-programme";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { EVENTBRITE_URL } from "@/lib/links";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "VX | International Tech Conferences & Business Summits" },
      {
        name: "description",
        content:
          "VX International Tech Conferences and Business Summits (VX Summit) brings technology, business, innovation, art and culture, and fashion leaders together. Next: VX International Tech Conference UK, Manchester, 10 December 2026. Register free.",
      },
      { property: "og:title", content: "VX | International Tech Conferences & Business Summits" },
      {
        property: "og:description",
        content:
          "VX International Tech Conferences and Business Summits (VX Summit) brings technology, business, innovation, art and culture, and fashion leaders together. Next: VX International Tech Conference UK, Manchester, 10 December 2026. Register free.",
      },
      {
        name: "keywords",
        content:
          "VX, VX Summit, VXSummit, VX International Tech Conferences and Business Summits, tech conferences, business summits, tech conference UK, Manchester tech conference, Building Trust in an AI Driven World, Miracle Agholor, Michael Ejim, Sunday Ekpo",
      },
      { name: "twitter:title", content: "VX | International Tech Conferences & Business Summits" },
      {
        name: "twitter:description",
        content:
          "VX International Tech Conferences and Business Summits (VX Summit) brings technology, business, innovation, art and culture, and fashion leaders together. Next: VX International Tech Conference UK, Manchester, 10 December 2026. Register free.",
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
            {
              "@type": "Event",
              name: "VX International Tech Conference UK 2026",
              description:
                "Building Trust in an AI-Driven World. A VX Summit tech conference in Manchester.",
              startDate: "2026-12-10",
              eventStatus: "https://schema.org/EventScheduled",
              eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
              location: {
                "@type": "Place",
                name: "Manchester",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "115 Fairfield Street",
                  addressLocality: "Manchester",
                  postalCode: "M12 6EL",
                  addressCountry: "GB",
                },
              },
              organizer: { "@id": "https://vxsummit.com/#organization" },
              performer: programmeSpeakerCards.flatMap((speaker) =>
                speaker.slug
                  ? [{
                      "@type": "Person",
                      name: speaker.name,
                      url: `https://vxsummit.com/people/${speaker.slug}`,
                    }]
                  : [],
              ),
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "GBP",
                availability: "https://schema.org/InStock",
                url: EVENTBRITE_URL,
              },
              url: "https://vxsummit.com/",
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

const stats = [
  { v: "3", l: "Continents in our network" },
  { v: "5", l: "Programme pillars" },
  { v: "1", l: "Global stage, Manchester 2026" },
];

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

const leadership = [
  { name: "Miracle Agholor", role: "Chair", photo: miraclePhoto.url },
  { name: "Michael Ejim", role: "Vice Chair", photo: michaelPhoto.url },
  { name: "Oluchi Imoh", role: "General Secretary", photo: oluchiPhoto.url },
  { name: "Miriam Ejim", role: "Finance Director", photo: miriamPhoto.url },
  {
    name: "Dr. Sunday Ekpo",
    role: "Partnerships Lead & Strategic Director",
    photo: sundayPhoto.url,
  },
];

const speakerInitials = (name: string) =>
  name
    .replace(/^(Dr\.?|Engr\.?)\s*/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0] ?? "")
    .join("")
    .toUpperCase();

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
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/55 to-background/10" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/85 via-background/30 to-transparent" />
        <div className="mx-auto flex min-h-[min(700px,82svh)] max-w-7xl flex-col justify-end px-6 pb-10 pt-20 sm:pb-14">
          <div className="max-w-5xl">
            <div className="mb-8 flex items-center gap-4">
              <img src={logo.url} alt="VX" className="h-8 w-auto sm:h-10" />
              <span className="h-7 w-px bg-foreground/30" aria-hidden />
              <p className="eyebrow tracking-[0.2em] text-foreground/75">VX International</p>
            </div>
            <h1 className="animate-rise font-hero text-[3.4rem] sm:text-7xl lg:text-[7.5rem]">
              Tech conferences
              <span className="mt-2 block font-serif text-[0.62em] font-normal normal-case italic leading-none tracking-normal text-accent [font-stretch:100%]">
                and business summits.
              </span>
            </h1>
            <p className="mt-7 max-w-md text-base leading-relaxed text-foreground/80 sm:text-lg">
              Connecting ideas, people and opportunity across borders.
            </p>
          </div>
          <a
            href="#summit"
            aria-label="Explore the VX International Tech Conference UK on 10 December 2026 in Manchester"
            className="group mt-12 grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 border-t border-foreground/25 pt-5 text-foreground transition-colors hover:border-accent sm:grid-cols-[auto_auto_1fr_auto]"
          >
            <span className="eyebrow col-span-2 tracking-[0.2em] text-primary sm:col-span-1">Next conference</span>
            <span className="text-sm font-medium sm:text-base">10 December 2026</span>
            <span className="hidden text-sm text-foreground/70 sm:block sm:text-base">Manchester, United Kingdom</span>
            <ArrowDown className="blink-down h-5 w-5 justify-self-end text-accent" aria-hidden />
          </a>
        </div>
      </section>

      {/* Formats */}
      <section className="mx-auto max-w-7xl px-6 pt-16 md:pt-20">
        <div className="mb-7 flex items-end justify-between gap-4 border-b border-border pb-5">
          <h2 className="font-display-x text-2xl sm:text-3xl">Ideas. Engineering. Enterprise.</h2>
          <span className="hidden font-mono text-xs text-accent sm:block">
            THE VX PLATFORM / 2026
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

      {/* Key figures carousel */}
      <section className="pt-16 md:pt-20" aria-label="Key figures">
        <div className="tech-marquee relative overflow-hidden border-y border-border bg-ink">
          <div className="tech-marquee-track flex w-max">
            {[...stats, ...stats, ...stats, ...stats].map((s, i) => (
              <div
                key={i}
                aria-hidden={i >= stats.length}
                className="flex items-center gap-5 border-r border-border px-8 py-7 md:px-12"
              >
                <span className="font-mono text-[0.65rem] text-accent">
                  [{String((i % stats.length) + 1).padStart(2, "0")}]
                </span>
                <span className="font-display-hero text-4xl text-primary md:text-5xl">{s.v}</span>
                <span className="max-w-[11rem] font-mono text-xs uppercase leading-snug tracking-wider text-muted-foreground">
                  {s.l}
                </span>
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming event gallery */}
      <section id="summit" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-20 md:py-24">
        <SectionHeading
          number="01"
          label="Upcoming"
          title={
            <>
              VX International <span className="text-accent">Tech Conference UK</span>
            </>
          }
        />
        <div className="grid items-start gap-8 md:grid-cols-3">
          <div className="min-w-0">
            <div className="editorial-card group relative isolate flex min-h-80 flex-col overflow-hidden p-6 sm:p-7">
              <img
                src={pitch}
                alt=""
                aria-hidden
                loading="lazy"
                className="img-zoom absolute inset-0 -z-10 h-full w-full object-cover opacity-40"
              />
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
            </div>
            <ul aria-label="Conference documents" className="mt-5 divide-y divide-border border-y border-border">
              {[
                { doc: "flyer", label: "Official flyer", meta: "JPG", href: flyer.url, file: "VX-International-Tech-Conference-2026-Flyer.jpg" },
                { doc: "bulletin", label: "Conference bulletin", meta: "PDF", href: bulletin.url, file: "VX-Conference-Bulletin.pdf" },
                { doc: "brochure", label: "Conference brochure", meta: "PDF", href: brochure.url, file: "VX-Conference-Brochure.pdf" },
              ].map((d) => (
                <li key={d.doc}>
                  <a
                    href={d.href}
                    download={d.file}
                    onClick={() =>
                      window.__lovableEvents?.track?.("project.document_downloaded", { document: d.doc })
                    }
                    className="group/doc flex items-center justify-between gap-4 py-3.5 text-sm transition-colors hover:text-accent focus-visible:text-accent focus-visible:outline-none"
                  >
                    <span className="min-w-0">{d.label}</span>
                    <span className="flex shrink-0 items-center gap-3 text-xs text-muted-foreground group-hover/doc:text-accent">
                      {d.meta}
                      <Download className="h-4 w-4" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 py-4 md:col-span-2 md:pl-6">
            <p className="eyebrow text-accent">Manchester · 10 December 2026</p>
            <h3 className="mt-5 max-w-xl font-display-x text-3xl sm:text-4xl">
              Building trust in an AI driven world.
            </h3>
            <dl className="mt-6 grid gap-5 border-y border-border py-5 sm:grid-cols-2">
              <div>
                <dt className="text-xs uppercase text-muted-foreground">Time</dt>
                <dd className="mt-2 text-sm">3:00 to 6:00 PM GMT</dd>
              </div>
              <div>
                <dt className="text-xs uppercase text-muted-foreground">Venue</dt>
                <dd className="mt-2 text-sm">
                  115 Fairfield Street
                  <br />
                  Manchester M12 6EL
                </dd>
              </div>
            </dl>
            <a
              href={EVENTBRITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Eventbrite registration QR code"
              className="mt-6 block w-fit"
            >
              <QRCodeSVG
                value={EVENTBRITE_URL}
                size={224}
                level="M"
                marginSize={4}
                title="Eventbrite registration for VX International Tech Conference 2026"
                className="h-56 w-56 max-w-full"
              />
            </a>
            <Button asChild className="mt-5 rounded-sm">
              <a href={EVENTBRITE_URL} target="_blank" rel="noopener noreferrer">
                Register free <ArrowUpRight />
              </a>
            </Button>
            <Link to="/programme" className="mt-5 flex w-fit items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-foreground">
              View conference programme <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Speakers on the programme */}
        <div className="mt-16 border-t border-border pt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-accent">On the programme</p>
              <h3 className="mt-4 font-display-x text-2xl sm:text-3xl">
                Speakers <span className="text-accent">&amp; contributors</span>
              </h3>
            </div>
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              {programmeSpeakerCards.length} confirmed
            </span>
          </div>
          <ul
            aria-label="Conference speakers and contributors"
            className="mt-9 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-5"
          >
            {programmeSpeakerCards.map((speaker) => (
              <li key={speaker.name}>
                {speaker.slug && speaker.photo ? (
                  <Link
                    to="/people/$slug"
                    params={{ slug: speaker.slug }}
                    className="group block"
                  >
                    <div className="pixel-corner overflow-hidden bg-muted">
                      <img
                        src={speaker.photo}
                        alt={speaker.name}
                        loading="lazy"
                        className="img-zoom aspect-[4/5] w-full object-cover object-top"
                      />
                    </div>
                    <h4 className="mt-4 font-display-x text-lg leading-snug">{speaker.name}</h4>
                    {speaker.role && (
                      <p className="mt-1 text-sm text-muted-foreground">{speaker.role}</p>
                    )}
                    <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium uppercase text-accent">
                      See more
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </p>
                  </Link>
                ) : (
                  <div>
                    <div className="pixel-corner flex aspect-[4/5] items-center justify-center border border-border bg-secondary">
                      <span className="font-display-hero text-3xl text-primary">
                        {speakerInitials(speaker.name)}
                      </span>
                    </div>
                    <h4 className="mt-4 font-display-x text-lg leading-snug">{speaker.name}</h4>
                    {speaker.role && (
                      <p className="mt-1 text-sm text-muted-foreground">{speaker.role}</p>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pillars */}
      <section className="border-y border-border bg-ink py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            number="02"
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
          number="03"
          label="Who should attend"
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

      {/* Leadership teaser */}
      <section className="border-t border-border py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            number="04"
            label="The team"
            title={
              <>
                The people behind <span className="text-accent">the stage.</span>
              </>
            }
            description="Leadership, global relations, publicity, technology and events teams working across the United Kingdom and Africa."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {leadership.map((m, i) => (
              <Link key={m.name} to="/team" className="group block">
                <div className="pixel-corner overflow-hidden bg-muted">
                  <img
                    src={m.photo}
                    alt={m.name}
                    loading="lazy"
                    className="img-zoom aspect-[4/5] w-full object-cover object-top"
                  />
                </div>
                <h3 className="mt-4 font-display-x text-xl">{m.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{m.role}</p>
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium uppercase text-accent">
                  See more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </p>
              </Link>
            ))}
          </div>
          <Link
            to="/team"
            className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-accent"
          >
            Meet the full team <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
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
            <span className="text-accent">05</span>Global outreach
          </p>
          <h2 className="font-display-x text-4xl md:text-5xl">
            Opportunity <span className="text-accent">without borders.</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            We open international conversations to emerging innovators and underrepresented
            technology ecosystems, particularly across Africa, connecting local expertise with wider
            markets and collaborators.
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
            <Link to="/about">
              Get involved <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
