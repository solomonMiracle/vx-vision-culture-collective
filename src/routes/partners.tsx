import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight, Mail } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { CONTACT_EMAIL, destinations, nextEdition, partnerMailto, partnerOpportunities } from "@/lib/platform";
import { sundayRecognition } from "@/lib/highlights";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/partners")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "Partner With VX: Sponsorship, Exhibition & Speaking | VX Summit",
      "Sponsor, exhibit, speak or partner with VX International Tech Conferences and Business Summits. VX 2027 is in planning, following the VX International Tech Conference UK in Manchester.",
      "/partners",
    ),
  component: PartnersPage,
});

const record = [
  { value: "2026", label: "VX International Tech Conference UK, Manchester" },
  { value: "5", label: "Pillars: tech, business, innovation, art and culture, fashion" },
  { value: "2027", label: "Next edition in planning" },
];

function PartnersPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-border bg-ink">
        <img src={sundayRecognition.url} alt="" width={1600} height={900} fetchPriority="high" className="absolute inset-y-0 right-0 -z-10 h-full w-full object-cover opacity-30 md:w-2/3" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/85 to-ink/20" />
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <p className="eyebrow text-accent">Partner with VX</p>
          <h1 className="mt-6 max-w-4xl font-display-hero text-5xl sm:text-7xl">Sponsor. Exhibit.<br /><span className="text-accent">Speak.</span></h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80">VX brings research, enterprise and creative practice onto one international stage. Join us as we take it to new cities.</p>
          <Button asChild size="lg" className="mt-9 h-12 rounded-sm">
            <a href={partnerMailto}><Mail />Start a conversation</a>
          </Button>
        </div>
      </section>

      <section className="border-b border-border">
        <dl className="mx-auto grid max-w-7xl divide-y divide-border px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {record.map((item) => (
            <div key={item.value} className="py-8 sm:px-8 sm:first:pl-0">
              <dd className="font-display-hero text-5xl text-primary">{item.value}</dd>
              <dt className="mt-3 max-w-[16rem] text-sm leading-relaxed text-muted-foreground">{item.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <SectionHeading number="01" label="Ways to take part" title={<>Choose how you <span className="text-accent">join the stage.</span></>} description="We welcome sponsors, exhibitors, speakers, professional bodies, innovation agencies, universities and media." />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {partnerOpportunities.map((opportunity, index) => (
            <li key={opportunity.title} className="editorial-card p-6">
              <span className="font-mono text-xs text-accent">0{index + 1}</span>
              <h3 className="mt-4 font-display-x text-2xl">{opportunity.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{opportunity.detail}</p>
            </li>
          ))}
          <li className="flex flex-col justify-between bg-primary p-6 text-primary-foreground">
            <h3 className="font-display-x text-2xl">Something else in mind?</h3>
            <a href={partnerMailto} className="mt-6 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4">{CONTACT_EMAIL} <ArrowRight className="h-4 w-4" /></a>
          </li>
        </ul>
      </section>

      <section className="border-y border-border bg-ink py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
          <div>
            <SectionHeading number="02" label="What comes next" title={<>{nextEdition.name}, <span className="text-accent">then the world.</span></>} />
            <dl className="grid gap-5 border-y border-border py-5 sm:grid-cols-2">
              <div><dt className="text-xs uppercase text-muted-foreground">Date</dt><dd className="mt-2">{nextEdition.date}</dd></div>
              <div><dt className="text-xs uppercase text-muted-foreground">Location</dt><dd className="mt-2">{nextEdition.location}</dd><dd className="mt-1 text-sm text-muted-foreground">{nextEdition.consideration}</dd></div>
            </dl>
            <p className="mt-6 leading-relaxed text-muted-foreground">Early partners help shape the theme, the exhibition and the speaker line up.</p>
            <Link to="/highlights" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent">See the Manchester conference <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <ul className="divide-y divide-border border-y border-border self-start">
            {destinations.map((destination) => (
              <li key={destination.place} className="flex items-center gap-4 py-4">
                <ChevronRight className="h-5 w-5 shrink-0 text-primary" strokeWidth={2.5} aria-hidden />
                <span className="min-w-0 flex-1"><span className="block font-medium">{destination.place}</span><span className="block text-xs text-muted-foreground">{destination.country}</span></span>
                <span className="text-right font-mono text-[0.65rem] uppercase tracking-wider text-accent">{destination.status}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
