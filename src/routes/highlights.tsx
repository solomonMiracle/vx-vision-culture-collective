import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { HighlightPhoto } from "@/components/HighlightPhoto";
import { awardHighlights, conferenceHighlights } from "@/lib/highlights";
import { pageHead, siteURL, organizationId } from "@/lib/seo";
export const Route = createFileRoute("/highlights")({
  staticData: { sitemap: true },
  head: () => ({
    ...pageHead("Conference Highlights & Awards | VX Summit Manchester 2026", "Explore award ceremony photographs and moments on stage from the VX International Tech Conference UK in Manchester on 10 December 2026.", "/highlights"),
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: "VX Conference Highlights 2026", url: siteURL + "/highlights", publisher: { "@id": organizationId }, mainEntity: { "@type": "ImageGallery", name: "VX Manchester conference photographs", image: conferenceHighlights.map(photo => ({ "@type": "ImageObject", contentUrl: siteURL + photo.url, caption: photo.caption })) } }) }],
  }),
  component: HighlightsPage,
});
function HighlightsPage() {
  return <>
    <section className="relative isolate overflow-hidden border-b border-border bg-ink">
      <img src={conferenceHighlights[0].url} alt="" width={1600} height={900} fetchPriority="high" className="absolute inset-y-0 right-0 -z-10 h-full w-full object-cover opacity-30 md:w-2/3" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/80 to-ink/20" />
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <p className="eyebrow text-accent">Manchester · 10 December 2026</p>
        <h1 className="mt-6 max-w-4xl font-display-hero text-5xl sm:text-7xl">The moments.<br /><span className="text-accent">The recognition.</span></h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80">Highlights from the VX International Tech Conference UK. Celebrating the people and contributions behind a shared vision for technology and business.</p>
        <nav aria-label="Highlights sections" className="mt-8 flex flex-wrap gap-5 text-sm font-medium"><a href="#awards" className="text-accent underline underline-offset-4">Awards &amp; honours</a><a href="#on-stage" className="text-accent underline underline-offset-4">On stage</a></nav>
      </div>
    </section>
    <section id="awards" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 md:py-24">
      <SectionHeading number="01" label="Awards & honours" title={<>Recognising <span className="text-accent">contributions.</span></>} description="Moments from the award ceremony. Select any photograph to view it in full." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{awardHighlights.map(photo => <HighlightPhoto key={photo.id} photo={photo} />)}</div>
    </section>
    <section id="on-stage" className="scroll-mt-24 border-y border-border bg-ink py-16 md:py-24"><div className="mx-auto max-w-7xl px-6">
      <SectionHeading number="02" label="On stage" title={<>Voices from <span className="text-accent">the conference.</span></>} />
      <div className="grid gap-5 sm:grid-cols-2">{conferenceHighlights.filter(photo => photo.category === "speaking").map(photo => <HighlightPhoto key={photo.id} photo={photo} />)}</div>
    </div></section>
    <div className="mx-auto max-w-7xl px-6 py-12"><Link to="/programme" className="inline-flex items-center gap-2 text-sm font-medium text-accent">Explore the conference programme <ArrowRight className="h-4 w-4" /></Link></div>
  </>;
}
