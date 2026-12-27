import { VXInteriorHero } from "@/components/VXInteriorHero";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { VXArchiveGallery } from "@/components/VXArchiveGallery";
import { conferenceHighlights, curatedHighlights, sundayRecognition, keynoteVoices } from "@/lib/highlights";
import { brandedVoices } from "@/lib/presentation-photos";
import { pageHead, siteURL, organizationId } from "@/lib/seo";
export const Route = createFileRoute("/highlights")({
  staticData: { sitemap: true },
  head: () => ({
    ...pageHead("Conference Highlights & Awards | VX Summit Manchester 2026", "Explore VX Manchester 2026 awards, Dr. Sunday Ekpo’s guest keynote and the expert panel moderated by Chidiogo Maureen Maduka.", "/highlights"),
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: "VX Conference Highlights 2026", url: siteURL + "/highlights", publisher: { "@id": organizationId }, mainEntity: { "@type": "ImageGallery", name: "VX conference and photographic archive", image: curatedHighlights.map(photo => ({ "@type": "ImageObject", contentUrl: siteURL + photo.url, caption: photo.caption })) } }) }],
  }),
  component: HighlightsPage,
});
const panelPhoto = conferenceHighlights.find(p=>p.category==="panels")!;
function HighlightsPage() {
  return <div className="vx-editorial-route">
    <VXInteriorHero image={panelPhoto.url} credit="Manchester 2026 · Original VX photograph" variant="vx-highlights-cinema">
      <p className="eyebrow text-accent">Manchester · 10 December 2026</p>
      <h1 className="font-display-hero text-5xl sm:text-7xl">Manchester.<br/><span className="text-accent">In focus.</span></h1>
      <p className="mt-6 max-w-xl text-lg">The keynotes, conversations, achievements and people behind VX International Tech Conference UK.</p>
      <nav aria-label="Highlights sections" className="vx-editorial-hero-links"><a href="#archive">Explore the photo archive <ArrowRight size={17}/></a><a href="#awards">Awards & honours</a></nav>
    </VXInteriorHero>
    <VXArchiveGallery/>
    <section className="vx-paper-scene vx-recognition-editorial" id="awards"><div className="vx-wrap">
      <header className="vx-editorial-head"><h2>Recognising<br/>contribution.</h2><p>Celebrating the researchers, leaders and collaborators who bring ideas to life.</p></header>
      <article className="vx-feature-split"><figure><img src={sundayRecognition.url} alt={sundayRecognition.caption} loading="lazy"/><figcaption>Manchester 2026 · Original conference photograph</figcaption></figure><div><p className="vx-editorial-kicker">Distinguished contribution</p><h3>Dr. Sunday Ekpo</h3><p>Partnerships Lead &amp; Strategic Director</p><p>{sundayRecognition.caption} A Chartered Engineer and Senior Lecturer at Manchester Metropolitan University, Dr. Ekpo chairs the Security and Assurance Ratings and Assessment Framework Pathway of the IEEE P3718 Hardware Security Working Group.</p><Link to="/people/$slug" params={{slug:"sunday-ekpo"}} className="vx-editorial-link">Read Dr. Sunday’s profile <ArrowRight size={18}/></Link></div></article>
      <div className="vx-award-note"><div><h3>ASSET Certificates of Distinction</h3><p>The recognition gallery includes the original records of the award recipients.</p></div><a href="#archive" className="vx-editorial-link">Browse the recognition gallery <ArrowRight size={18}/></a></div>
    </div></section>
    <section id="keynotes" className="vx-paper-scene"><div className="vx-wrap"><header className="vx-editorial-head"><h2>Perspectives<br/>on trust.</h2><p>Meet the keynote contributors who explored innovation, accountability and technology people can trust.</p></header><div className="vx-keynote-list">{keynoteVoices.map(voice=><article key={voice.name}><img src={brandedVoices[voice.name]??voice.photo} alt={voice.name} loading="lazy"/><div><p className="vx-editorial-kicker">{voice.role}</p><h3>{voice.name}</h3><p>{voice.bio}</p>{brandedVoices[voice.name]&&<p className="vx-small-note">VX editorial portrait</p>}<a className="vx-editorial-link" href={voice.source} target="_blank" rel="noopener noreferrer">Read the conference reflection <ArrowRight size={18}/></a></div></article>)}</div><Link to="/partners" className="vx-editorial-link">Partner with VX for 2027 <ArrowRight size={18}/></Link></div></section>
  </div>;
}
