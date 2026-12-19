import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { HighlightPhoto } from "@/components/HighlightPhoto";
import { awardHighlights, conferenceHighlights, founderRecognition, sundayRecognition, keynoteVoices } from "@/lib/highlights";
import { pageHead, siteURL, organizationId } from "@/lib/seo";
export const Route = createFileRoute("/highlights")({
  staticData: { sitemap: true },
  head: () => ({
    ...pageHead("Conference Highlights & Awards | VX Summit Manchester 2026", "Explore VX Manchester 2026 awards, Dr. Sunday Ekpo’s guest keynote and the expert panel moderated by Chidiogo Maureen Maduka.", "/highlights"),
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
        <nav aria-label="Highlights sections" className="mt-8 flex flex-wrap gap-5 text-sm font-medium"><a href="#awards" className="text-accent underline underline-offset-4">Awards &amp; honours</a><a href="#on-stage" className="text-accent underline underline-offset-4">On stage</a><a href="#panel" className="text-accent underline underline-offset-4">Expert panel</a><a href="#books" className="text-accent underline underline-offset-4">Book launch</a><a href="#keynotes" className="text-accent underline underline-offset-4">Keynote voices</a></nav>
      </div>
    </section>
    <section id="awards" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 md:py-24">
      <SectionHeading number="01" label="Awards & honours" title={<>Recognising <span className="text-accent">contributions.</span></>} description="Moments from the award ceremony. Select any photograph to view it in full." />
      <div className="mb-10 grid items-center gap-8 lg:grid-cols-2">
        <HighlightPhoto photo={founderRecognition} />
        <div><p className="eyebrow text-accent">Founder recognition</p><h2 className="mt-4 font-display-x text-3xl">Miracle Agholor</h2><p className="mt-2 text-accent">Founder and Chair, VX International Tech Conferences and Business Summits</p><p className="mt-5 leading-relaxed text-muted-foreground">Recognised for founding VX and bringing together technology, business and international perspectives. Miracle is also the founder of ASSET Vision Alliance.</p><Link to="/people/$slug" params={{ slug: "miracle-agholor" }} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent">Read Miracle’s profile <ArrowRight className="h-4 w-4" /></Link></div>
      </div>
      <article aria-label="Dr. Sunday Ekpo recognition spotlight" className="mb-10 grid items-center gap-8 border-y border-border py-10 lg:grid-cols-2">
        <HighlightPhoto photo={sundayRecognition} />
        <div>
          <p className="eyebrow text-accent">Distinguished contribution</p>
          <h2 className="mt-4 font-display-x text-3xl">Dr. Sunday Ekpo</h2>
          <p className="mt-2 text-accent">Partnerships Lead &amp; Strategic Director</p>
          <p className="mt-5 leading-relaxed text-muted-foreground">Paul Sheedy presents Dr. Sunday Ekpo with a Certificate of Distinguished Contribution at the VX International Tech Conference UK.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">A Chartered Engineer and Senior Lecturer at Manchester Metropolitan University, Dr. Ekpo chairs the Security and Assurance Ratings and Assessment Framework Pathway of the IEEE P3718 Hardware Security Working Group.</p>
          <Link to="/people/$slug" params={{ slug: "sunday-ekpo" }} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent">Read Dr. Sunday’s profile <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </article>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{awardHighlights.filter(photo => photo.id !== founderRecognition.id && photo.id !== sundayRecognition.id).map(photo => <HighlightPhoto key={photo.id} photo={photo} />)}</div>
    </section>
    <section id="on-stage" className="scroll-mt-24 border-y border-border bg-ink py-16 md:py-24"><div className="mx-auto max-w-7xl px-6">
      <SectionHeading number="02" label="On stage" title={<>Voices from <span className="text-accent">the conference.</span></>} />
      <div className="grid gap-5 sm:grid-cols-2">{conferenceHighlights.filter(photo => photo.category === "speaking").map(photo => <HighlightPhoto key={photo.id} photo={photo} />)}</div>
    </div></section>
    <section id="panel" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 md:py-24">
      <SectionHeading number="03" label="Expert panel" title={<>Beyond <span className="text-accent">AI adoption.</span></>} description="Building trust, managing risk and driving real world impact. Moderated by Chidiogo Maureen Maduka, VX Head of Media and Publicity." />
      <div className="max-w-4xl">{conferenceHighlights.filter(photo => photo.category === "panels").map(photo => <HighlightPhoto key={photo.id} photo={photo} />)}</div>
    </section>
    <section id="books" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 md:py-24">
      <SectionHeading number="04" label="Book launch" title={<>Ideas beyond <span className="text-accent">the stage.</span></>} description="Oluchi Imoh presents Visible by Design." />
      <div className="max-w-3xl">{conferenceHighlights.filter(photo => photo.category === "books").map(photo => <HighlightPhoto key={photo.id} photo={photo} />)}</div>
    </section>
    <section id="keynotes" className="scroll-mt-24 border-y border-border bg-ink py-16 md:py-24"><div className="mx-auto max-w-7xl px-6">
      <SectionHeading number="05" label="Keynote voices" title={<>Perspectives on <span className="text-accent">trust.</span></>} description="Meet the keynote contributors who explored innovation, accountability and technology people can trust." />
      <div className="grid gap-6 md:grid-cols-2">{keynoteVoices.map(voice => <article key={voice.name} className="editorial-card overflow-hidden">
        <img src={voice.photo} alt={`${voice.name}, keynote speaker`} width={400} height={422} loading="lazy" className="h-72 w-full object-contain bg-background" />
        <div className="p-6"><p className="eyebrow text-accent">{voice.role}</p><h3 className="mt-3 font-display-x text-2xl">{voice.name}</h3><p className="mt-4 leading-relaxed text-muted-foreground">{voice.bio}</p>{voice.name === "Miracle Agholor" ? <Link to="/people/$slug" params={{ slug: "miracle-agholor" }} className="mt-5 inline-flex items-center gap-2 text-sm text-accent">Read Miracle’s profile <ArrowRight className="h-4 w-4" /></Link> : <a href={voice.source} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm text-accent">Read the conference reflection <ArrowRight className="h-4 w-4" /></a>}</div>
      </article>)}</div>
    </div></section>
    <div className="mx-auto max-w-7xl px-6 py-12"><Link to="/partners" className="inline-flex items-center gap-2 text-sm font-medium text-accent">Partner with VX for 2027 <ArrowRight className="h-4 w-4" /></Link></div>
  </>;
}
