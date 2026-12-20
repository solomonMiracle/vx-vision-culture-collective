import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronRight, Mail } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { CONTACT_EMAIL, destinations, nextEdition, partnerMailto, partnerOpportunities, alliancePartner, assetCouncilPartner, innovationEcosystem, academicCollaboration, vxPodcast, technologyPartners, culturalPartner } from "@/lib/platform";
import { sundayRecognition } from "@/lib/highlights";
import { organizationId, pageHead, siteURL } from "@/lib/seo";

export const Route = createFileRoute("/partners")({
  staticData: { sitemap: true },
  head: () => ({
    ...pageHead(
      "Tech Conference Sponsorship & Exhibition | Partner with VX",
      "Explore VX 2027 tech conference sponsorship, exhibitions and partnerships across research, technology and culture. Meet our partners and connect with the VX team.",
      "/partners",
    ),
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": siteURL + "/partners#webpage",
        url: siteURL + "/partners",
        name: "Tech conference sponsorship and partnerships with VX",
        description: "Sponsorship, exhibitions, speaking and research collaboration for VX 2027. Dates, venue and sponsorship prices are not yet announced.",
        about: { "@id": organizationId },
        mentions: [alliancePartner, assetCouncilPartner, ...technologyPartners, culturalPartner].map((partner) => ({
          "@type": "Organization", name: partner.name, url: partner.url,
        })),
      }),
    }],
  }),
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
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80">VX brings research, enterprise and creative practice onto one international stage. Explore tech conference sponsorship, exhibition opportunities and research partnerships for VX 2027.</p>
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
        <div className="mt-12 max-w-4xl">
          <h2 className="font-display-x text-2xl">Connect research, enterprise and new ideas</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">VX is designed for founders, technology and business leaders, investors, researchers, universities and creative practitioners. Partners can contribute expertise, demonstrate innovation and help shape conversations across our five pillars.</p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Opportunities are discussed individually with the VX team. Sponsorship prices, audience figures, exhibition allocations and the VX 2027 programme are not yet published.</p>
        </div>
      </section>

      <section id="academic-collaboration" className="scroll-mt-24 border-y border-border bg-ink py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading number="02" label={alliancePartner.designation} title={<>Knowledge meets <span className="text-accent">opportunity.</span></>} />
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
            <a href={alliancePartner.url} target="_blank" rel="noopener noreferrer" className="block transition-opacity hover:opacity-80">
              <img src={alliancePartner.logo} alt="ASSET Vizion Alliance emblem" width={1160} height={320} loading="lazy" className="h-auto w-full max-w-md" />
              <h2 className="mt-6 font-display-x text-3xl">{alliancePartner.name}</h2>
              <span className="mt-4 inline-flex items-center gap-2 text-sm text-accent">Visit the Alliance <ArrowUpRight className="h-4 w-4" aria-hidden /></span>
            </a>
            <div>
              <p className="text-lg leading-relaxed text-muted-foreground">{alliancePartner.description}</p>
              <h3 className="mt-8 font-display-x text-2xl">{alliancePartner.council.name}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{alliancePartner.council.description}</p>
              <a href={alliancePartner.council.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent">Explore Alliance governance <ArrowUpRight className="h-4 w-4" aria-hidden /></a>
            </div>
          </div>
          <div className="mt-14 grid items-start gap-8 md:grid-cols-[1fr_1.5fr]">
            <a href={assetCouncilPartner.url} target="_blank" rel="noopener noreferrer" className="block transition-opacity hover:opacity-80">
              <img src={assetCouncilPartner.logo} alt="ASSET Council logo" width={600} height={150} loading="lazy" className="h-auto w-full max-w-sm" />
              <h3 className="mt-5 font-display-x text-2xl">{assetCouncilPartner.name}</h3>
              <span className="mt-3 inline-flex items-center gap-2 text-sm text-accent">Visit ASSET <ArrowUpRight className="h-4 w-4" aria-hidden /></span>
            </a>
            <div>
              <p className="eyebrow text-accent">{assetCouncilPartner.designation}</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">{assetCouncilPartner.description}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{assetCouncilPartner.distinction}</p>
            </div>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {innovationEcosystem.map((organisation) => (
              <div key={organisation.name}>
                <p className="eyebrow text-accent">{organisation.purpose}</p>
                <h3 className="mt-4 font-display-x text-2xl">{organisation.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{organisation.detail}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-4xl text-sm leading-relaxed text-muted-foreground">{academicCollaboration.independence}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24" aria-labelledby="technology-partners-title">
        <SectionHeading number="03" label="Technology partners" title={<span id="technology-partners-title">Intelligence for the <span className="text-accent">world we build.</span></span>} />
        <div className="grid gap-8 md:grid-cols-2">
          {technologyPartners.map((partner) => (
            <article key={partner.name} className="editorial-card p-6 sm:p-8">
              <h3 className="font-display-x text-2xl">{partner.name}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{partner.description}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{partner.contribution}</p>
              <a href={partner.url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent">Visit {partner.name} <ArrowUpRight className="h-4 w-4" aria-hidden /></a>
            </article>
          ))}
        </div>
      </section>

      <section id="cultural-showcase" aria-labelledby="cultural-partner-title" className="scroll-mt-24 border-y border-border bg-ink py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading number="04" label="Art & Culture" title={<span id="cultural-partner-title">Art that connects <span className="text-accent">ideas and people.</span></span>} description="Original artwork brings a human perspective to conversations about technology, leadership and the future." />
          <div className="mb-10 max-w-3xl">
            <p className="eyebrow text-accent">{culturalPartner.designation}</p>
            <h3 className="mt-3 font-display-x text-2xl">{culturalPartner.name}</h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">{culturalPartner.description}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Three original oil paintings selected for their connection to VX’s five pillar platform. The interpretations below are VX’s editorial perspective.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {culturalPartner.showcase.artworks.map((artwork) => (
              <article key={artwork.name} className="editorial-card overflow-hidden">
                <a href={artwork.url} target="_blank" rel="noopener noreferrer" aria-label={`View ${artwork.name} at Mimike`} className="block bg-background">
                  <img src={artwork.image} alt={`${artwork.name}, original oil painting by Mimike Art & Interiors`} width={artwork.width} height={artwork.height} loading="lazy" className="aspect-[3/4] w-full object-contain" />
                </a>
                <div className="p-6">
                  <p className="eyebrow text-accent">{artwork.theme}</p>
                  <h3 className="mt-3 font-display-x text-2xl">{artwork.name}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{artwork.description}</p>
                  <p className="mt-5 text-xs text-muted-foreground">Oil on canvas · 76 × 102 cm · Black frame</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 text-xs leading-relaxed text-muted-foreground">Artwork and photographs courtesy of {culturalPartner.name}. An online showcase, not a record of a past VX installation.</p>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="font-display-x text-xl">Artwork enquiries</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">For availability and private acquisitions, please contact Mimike directly.</p>
              <a href={culturalPartner.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent">Visit {culturalPartner.name} <ArrowUpRight className="h-4 w-4" aria-hidden /></a>
            </div>
            <div>
              <h3 className="font-display-x text-xl">Bring creative practice to VX</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">We welcome conversations with artists, galleries and cultural organisations about connecting their work with research and enterprise.</p>
              <a href={partnerMailto} className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent">Discuss a cultural partnership <ArrowRight className="h-4 w-4" aria-hidden /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <SectionHeading number="05" label="Academic collaboration · In planning" title={<>Research meets the <span className="text-accent">international stage.</span></>} />
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="font-display-x text-2xl">ASSET VX Week and the academic symposium</h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">{academicCollaboration.description}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{academicCollaboration.symposium}</p>
          </div>
          <div>
            <h3 className="font-display-x text-2xl">Conversations beyond the conference</h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">{vxPodcast.description}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{academicCollaboration.publication}</p>
            <Link to="/insights" hash="podcast" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent">Follow VX Insights <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-ink py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
          <div>
            <SectionHeading number="06" label="What comes next" title={<>{nextEdition.name}, <span className="text-accent">then the world.</span></>} />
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
