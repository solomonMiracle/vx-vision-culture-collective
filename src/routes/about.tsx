import { VXInteriorHero } from "@/components/VXInteriorHero";
import { createFileRoute, Link } from "@tanstack/react-router";
import { VXAboutJourney } from "@/components/VXAboutJourney";
import { conferenceHighlights } from "@/lib/highlights";
import { presentedPhoto } from "@/lib/presentation-photos";
import { pillars } from "@/lib/pillars";
import { ArrowRight } from "lucide-react";
import { shareImageMeta } from "@/lib/seo";


export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "About VX | International Tech Conferences & Business Summits" },
      { name: "description", content: "About VX International Tech Conferences and Business Summits: a global platform uniting innovators, entrepreneurs, investors and creators from Africa, the UK and beyond." },
      { property: "og:title", content: "About VX | International Tech Conferences & Business Summits" },
      { property: "og:description", content: "About VX International Tech Conferences and Business Summits: a global platform uniting innovators, entrepreneurs, investors and creators from Africa, the UK and beyond." },
      { property: "og:url", content: "https://vxsummit.com/about" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareImageMeta(),
    ],
    links: [{ rel: "canonical", href: "https://vxsummit.com/about" }],
  }),
  component: About,
});

const values = [
  "Innovation and creativity",
  "Bold thinking that challenges convention",
  "Collaboration and knowledge sharing",
  "Excellence and responsible leadership",
  "Inclusivity and global representation",
  "Practical solutions with measurable impact",
];

function About() {
  return <div className="vx-editorial-route">
    <VXInteriorHero image={presentedPhoto(conferenceHighlights.find(p=>p.id==="miracle-keynote-trust")!)} credit="Manchester 2026 · VX editorial backdrop" variant="vx-about-cinema">
      <p className="eyebrow text-accent">About VX International</p><h1 className="font-display-hero text-5xl sm:text-7xl">Ideas without<br/><span className="text-accent">borders.</span></h1><p className="mt-6 max-w-xl text-lg">An international stage where research, enterprise and creativity meet.</p><nav className="vx-editorial-hero-links" aria-label="About sections"><a href="#our-purpose">Our purpose <ArrowRight size={17}/></a><a href="#our-programme">Our programme</a></nav>
    </VXInteriorHero>
    <section className="vx-paper-scene" id="our-purpose"><div className="vx-wrap vx-intro-split"><h2>One vision.<br/>Many worlds.</h2><div><p className="vx-lead-copy">Our vision is a globally recognised platform where research, enterprise and creative practice meet.</p><p>VX connects communities across Africa, the United Kingdom and beyond through conferences, exhibitions and business summits. We bring people together to exchange knowledge, demonstrate ideas and explore collaborations.</p></div></div></section>
    <VXAboutJourney/>
    <section className="vx-paper-scene" id="our-programme"><div className="vx-wrap"><header className="vx-editorial-head"><h2>Five pillars.<br/>One international stage.</h2><p>Distinct disciplines, brought together by a shared pursuit of possibility.</p></header><div className="vx-about-pillars">{pillars.map(p=><Link key={p.slug} to="/pillars/$slug" params={{slug:p.slug}}><img src={p.image} alt="" loading="lazy"/><div><h3>{p.name}</h3><p>{p.tagline}</p></div><ArrowRight size={20}/></Link>)}</div></div></section>
    <section className="vx-ink-scene"><div className="vx-wrap vx-intro-split"><div><p className="vx-editorial-kicker">Our principles</p><h2>What we<br/>stand for.</h2></div><ul className="vx-principles">{values.map(v=><li key={v}>{v}</li>)}</ul></div></section>
    <section className="vx-paper-scene"><div className="vx-wrap vx-intro-split vx-about-impact"><div><p className="vx-editorial-kicker">Our impact</p><h2>Ideas into<br/>opportunity.</h2></div><div><p className="vx-lead-copy">A place for knowledge, collaboration and action.</p><p>Through demonstrations, knowledge exchange and partnerships, our events connect emerging ideas with practical opportunities across technology, enterprise and the creative industries.</p><div className="vx-about-impact-links"><Link to="/highlights" className="vx-editorial-link">Explore the highlights <ArrowRight size={18}/></Link><Link to="/partners" className="vx-editorial-link">Work with VX <ArrowRight size={18}/></Link></div></div></div></section>
  </div>;
}
