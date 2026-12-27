import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { culturalPartner, partnerMailto } from "@/lib/platform";
import { type Pillar, pillars } from "@/lib/pillars";
import robotics from "@/assets/photos/robotic_arm.jpg.asset.json";
import fashionCatwalk from "@/assets/photos/fashion_catwalk.jpg.asset.json";
import fashionStudio from "@/assets/photos/fashion_studio.jpg.asset.json";
import engineering from "@/assets/photos/engineering-workstation.jpg.asset.json";
import startup from "@/assets/photos/startup_pitch.jpg.asset.json";
import innovationWorkspace from "@/assets/photos/innovation_workspace.jpg.asset.json";
import engineeringExpo from "@/assets/photos/engineering_expo.jpg";

const programmeNotes: Record<string, string[]> = {
  tech: [
    "Explore practical AI, autonomous agents and trustworthy decision-making. Bring a prototype, a research problem or a case study.",
    "From sensors and embedded control to robotic automation, explore how physical systems can work together.",
    "Explore secure transactions, digital identity and financial infrastructure through technical and commercial perspectives.",
    "Explore electronics, RF communications, drones, semiconductor design, energy systems and space technology.",
    "Connect digital twins, telecommunications, distributed computing and resilient infrastructure to real-world needs.",
  ],
  business: [
    "Meet the challenges of turning a promising idea into a sustainable enterprise.",
    "Explore funding readiness, responsible investment and how founders can tell a convincing story.",
    "Learn how organisations can adopt technology with a focus on people, process and measurable value.",
    "Explore cross-border opportunities, routes to market and international collaboration.",
    "Connect leadership with responsible decision-making, resilience and long-term growth.",
  ],
  innovation: [
    "Connect researchers and practitioners through methods, demonstrations and questions worth investigating.",
    "Explore accessible, responsible digital health, engineering and translational research.",
    "Examine renewable energy, efficient infrastructure, environmental monitoring and climate resilience.",
    "Explore hands-on learning, digital skills, entrepreneurship and pathways into research.",
    "Discuss how innovation interacts with regulation, inclusive access and public needs.",
  ],
  "art-culture": [
    "Discover visual storytelling through painting, sculpture, photography and digital installations.",
    "Explore how sound, moving images and immersive media communicate new perspectives.",
    "Bring personal histories, cultural stories and creative narratives into conversation.",
    "Explore the craft, knowledge and heritage that inform contemporary creative practice.",
    "Explore interactive art, generative media, light installations and technology-led creative work.",
  ],
  fashion: [
    "Explore original silhouettes, clothing as visual expression and the emerging language of design.",
    "Discuss the lifecycle of materials, repair, circularity and responsible production.",
    "Explore digital design, smart textiles, connected wearables and computational fabrication.",
    "Connect creative identity with brand strategy, retail innovation and international audiences.",
    "Celebrate textile histories, material experimentation and contemporary craft.",
  ],
};

export function MimikeExhibition() {
  const artworks = culturalPartner.showcase.artworks;
  const [active, setActive] = useState(0);
  const work = artworks[active]!;
  return <section id="mimike-exhibition" className="vx-art-exhibition" aria-labelledby="vx-mimike-title">
    <div className="vx-wrap">
      <div className="vx-art-intro">
        <div><p className="vx-editorial-kicker">Online exhibition · Mimike Art &amp; Interiors</p><h2 id="vx-mimike-title">Art that connects.</h2></div>
        <p>Discover original paintings through the lenses of collaboration, vision and progress. {culturalPartner.name} is VX's cultural and ambience partner.</p>
      </div>
      <div className="vx-art-stage">
        <div className="vx-art-wall">
          <Dialog>
            <DialogTrigger asChild><button type="button" className="vx-art-object" aria-label={`Enlarge ${work.name}`} key={work.name}><img src={work.image} alt={`${work.name}, original artwork by Mimike Art & Interiors`} width={work.width} height={work.height} loading="lazy" decoding="async" /><span><Maximize2 size={17}/> View artwork</span></button></DialogTrigger>
            <DialogContent className="w-[calc(100%-2rem)] max-w-4xl max-h-[92svh] overflow-y-auto bg-[#111622] text-white p-6 pt-12">
              <DialogTitle>{work.name}</DialogTitle><DialogDescription className="text-white/70">Original oil painting by Mimike Art &amp; Interiors</DialogDescription>
              <img src={work.image} alt={work.name} className="max-h-[70svh] w-full object-contain" />
            </DialogContent>
          </Dialog>
        </div>
        <div className="vx-art-label" key={work.name}>
          <p className="vx-editorial-kicker">{work.theme}</p><h3>{work.name}</h3>
          <p>{work.description}</p><p className="vx-art-details">Oil on canvas · 76 × 102 cm · Black frame</p>
          <a href={work.url} target="_blank" rel="noopener noreferrer" className="vx-dark-link">View at Mimike <ArrowUpRight size={16}/></a>
          <div className="vx-art-controls" role="group" aria-label="Browse artworks">
            <button aria-label="Previous artwork" onClick={()=>setActive((active+artworks.length-1)%artworks.length)}><ArrowLeft size={20}/></button>
            <span aria-live="polite">{active+1} / {artworks.length}</span>
            <button aria-label="Next artwork" onClick={()=>setActive((active+1)%artworks.length)}><ArrowRight size={20}/></button>
          </div>
        </div>
      </div>
      <div className="vx-art-thumbs" aria-label="Select artwork">
        {artworks.map((art,i)=><button key={art.name} aria-pressed={active===i} onClick={()=>setActive(i)}><img src={art.image} alt="" width={art.width} height={art.height} loading="lazy" /><span>{art.name}</span></button>)}
      </div>
      <p className="vx-art-credit">Artwork and photography: Mimike Art &amp; Interiors. VX editorial interpretations; online selection, not a record of past installation. <a href={culturalPartner.url} target="_blank" rel="noopener noreferrer">Explore the artist’s collection.</a></p>
    </div>
  </section>;
}

const showcases = {
  "art-culture": [
    {title:"Technology as a creative medium.", description:"Explore how artists can use physical light, interactive systems, digital projection, robotics and generative media to create works that respond to an audience.", image:robotics.url, fallback:engineering.url, caption:"Robotics and creative practice", link:"fashion", action:"Explore fashion & design"},
    {title:"Fashion as art.", description:"We welcome fashion designers and textile artists to exhibit expressive garments, wearable sculpture, original materials and the processes behind their design.", image:fashionCatwalk.url, fallback:fashionStudio.url, caption:"Fashion and design", link:"fashion", action:"Visit the Fashion pillar"},
  ],
  fashion: [
    {title:"Design beyond the runway.", description:"From expressive silhouettes to experimental textiles, the gallery can make clothing, materials and design stories visible. We welcome independent designers and emerging creative voices.", image:fashionCatwalk.url, fallback:fashionStudio.url, caption:"Fashion and runway design", link:"art-culture", action:"Explore Art & Culture"},
    {title:"The future is woven.", description:"Explore technology-driven design: digital garments, smart textiles, sustainable materials and new forms of manufacturing. Connect creative talent with the people building technology.", image:fashionStudio.url, fallback:engineering.url, caption:"Fashion design and material experimentation", link:"tech", action:"Explore Tech"},
  ],
  tech: [{title:"Technology you can explore.", description:"VX welcomes working demonstrations and emerging research in robotics, drones, AI, RF and telecommunications, renewable energy, space and spatial intelligence, digital twins and application development. Propose your demonstration for a future summit.", image:engineeringExpo, fallback:engineering.url, caption:"Engineering exhibition", link:"innovation", action:"Explore Innovation"}],
  innovation: [{title:"Research into useful ideas.", description:"Bring experiments, engineering prototypes and practical questions to the same room as businesses and researchers. Explore technology and new approaches across digital infrastructure, sustainable energy, education and health.", image:engineering.url, fallback:innovationWorkspace.url, caption:"Engineering and research", link:"tech", action:"Explore Tech"}],
  business: [{title:"A stage for enterprise.", description:"Share a company story, pitch an emerging product, explore business development or connect with potential collaborators across research and enterprise. The next summit programme is in planning.", image:startup.url, fallback:innovationWorkspace.url, caption:"Enterprise and knowledge exchange", link:"innovation", action:"Explore Innovation"}],
} satisfies Record<string,{title:string;description:string;image:string;fallback:string;caption:string;link:string;action:string}[]>;

export function VXPillarEditorial({ pillar }: { pillar: Pillar }) {
  const [active, setActive] = useState(0);
  const focus = pillar.topics[active] ?? pillar.topics[0];
  const scenes = showcases[pillar.slug as keyof typeof showcases] ?? [];
  return <div className="vx-editorial-page">
    <section className="vx-interior-cinema" aria-labelledby="vx-pillar-title">
      <div className="vx-interior-media"><img src={pillar.image} alt="" fetchPriority="high" /></div>
      <div className="vx-interior-shade" aria-hidden="true"/>
      <div className="vx-wrap vx-interior-copy">
        <p className="vx-live-kicker">VX International · Programme</p>
        <h1 id="vx-pillar-title">{pillar.name}.</h1>
        <h2>{pillar.tagline}</h2><p>{pillar.description}</p>
        <a href="#track-focus" className="vx-text-link">Explore the programme <ArrowRight size={18}/></a>
        {pillar.slug==="art-culture" && <a href="#mimike-exhibition" className="vx-text-link">Enter the online exhibition <ArrowRight size={18}/></a>}
      </div><span className="vx-interior-credit">{pillar.imageCaption}</span>
    </section>
    <section id="track-focus" className="vx-focus-area">
      <div className="vx-wrap">
        <header className="vx-art-intro"><div><p className="vx-editorial-kicker">Explore the programme</p><h2>Ideas in focus.</h2></div><p>Discover the questions, industries and creative practices that shape this pillar.</p></header>
        <div className="vx-focus-layout">
          <div className="vx-focus-tabs" role="group" aria-label={`${pillar.name} focus areas`}>{pillar.topics.map((topic,i)=><button type="button" key={topic} aria-pressed={active===i} onClick={()=>setActive(i)}><span>{topic}</span><ArrowRight size={20}/></button>)}</div>
          <div className="vx-focus-story" key={focus}><p className="vx-editorial-kicker">{pillar.name}</p><h3>{focus}</h3><p>{programmeNotes[pillar.slug]?.[active]}</p><a className="vx-dark-link" href={`mailto:info@vxsummit.com?subject=${encodeURIComponent("VX programme proposal: "+focus)}`}>Propose a session <ArrowUpRight size={16}/></a></div>
        </div>
        <p className="vx-art-credit">Future programme themes. Sessions, dates and speakers will be announced.</p>
      </div>
    </section>
    {pillar.slug==="art-culture" && <MimikeExhibition/>}
    {scenes.map(scene=><section className="vx-pillar-scene" key={scene.title}>
      <div className="vx-pillar-scene-media"><img src={scene.image} onError={e=>{if(e.currentTarget.getAttribute("src")!==scene.fallback)e.currentTarget.src=scene.fallback;}} alt="" loading="lazy" decoding="async"/><span>{scene.caption}</span></div>
      <div className="vx-pillar-scene-copy"><h2>{scene.title}</h2><p>{scene.description}</p><Link to="/pillars/$slug" params={{slug:scene.link}} className="vx-text-link">{scene.action} <ArrowUpRight size={17}/></Link></div>
    </section>)}
    <section className="vx-track-invite"><div className="vx-wrap"><div><p className="vx-editorial-kicker">Take part</p><h2>Bring your ideas to VX.</h2><p>Propose a talk, an exhibition, a research demonstration or a creative collaboration.</p></div><a className="vx-invite-action" href={partnerMailto}>Start a conversation <ArrowUpRight size={18}/></a></div></section>
    <section className="vx-more-pillar"><div className="vx-wrap"><h2>Explore the other pillars.</h2><div className="vx-more-links">{pillars.filter(p=>p.slug!==pillar.slug).map(p=><Link key={p.slug} to="/pillars/$slug" params={{slug:p.slug}}><img src={p.image} alt="" loading="lazy"/><span>{p.name}<ArrowUpRight size={19}/></span></Link>)}</div></div></section>
  </div>;
}
