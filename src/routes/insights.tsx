import { VXInteriorHero } from "@/components/VXInteriorHero";
import { createFileRoute, Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import { conferenceHighlights } from "@/lib/highlights";
import { Button } from "@/components/ui/button";
import { getInsightTopics } from "@/lib/insights.functions";
import { dispatches, vxPodcast, academicCollaboration } from "@/lib/platform";
import { brandedVoices, presentedPhoto, dispatchPresentedPhoto } from "@/lib/presentation-photos";
import { pageHead } from "@/lib/seo";
import { vxReflections, getVXReflection } from "@/lib/vx-reflections";
import { SectionHeading } from "@/components/SectionHeading";
import { VXScrollMotion } from "@/components/VXScrollMotion";

export const Route = createFileRoute("/insights")({
  staticData: { sitemap: true },
  loader: () => getInsightTopics(),
  head: () =>
    pageHead(
      "Insights: Technology, Business, Innovation, Culture & Fashion News | VX Summit",
      "Original VX reflections on trust, AI and research from Manchester, alongside publisher headlines across five pillars and news of the forthcoming VX podcast.",
      "/insights",
    ),
  errorComponent: InsightsError,
  notFoundComponent: () => (
    <div className="mx-auto max-w-7xl px-6 py-24">
      <h1 className="font-display-x text-3xl">Insights could not be found.</h1>
      <Link to="/" className="mt-6 inline-flex items-center gap-2 text-accent">Return home <ArrowRight className="h-4 w-4" /></Link>
    </div>
  ),
  component: InsightsPage,
});

function InsightsError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="mx-auto max-w-7xl px-6 py-24">
      <h1 className="font-display-x text-3xl">The headlines could not be loaded.</h1>
      <p className="mt-3 text-muted-foreground">Please try again in a moment.</p>
      <Button className="mt-6 rounded-sm" onClick={() => { void router.invalidate(); reset(); }}>Try again</Button>
    </div>
  );
}

const publisherUrls:Record<string,string> = {tech:"https://www.bbc.com/news/technology",business:"https://www.bbc.com/news/business",innovation:"https://www.technologyreview.com/", "art-culture":"https://www.bbc.com/news/entertainment_and_arts", fashion:"https://www.theguardian.com/fashion"};
const lead = dispatches.find(d=>d.id==="miracle-agholor")!;
const editorialDispatches = [lead, ...dispatches.filter(d=>d.id!==lead.id && d.id!=="moses-bankole")];
function InsightsPage() {
 const {topics}=Route.useLoaderData();
 const [storyId,setStoryId]=useState<string>(lead.id);
 const storyLead=useRef<HTMLElement>(null);
 const [topicId,setTopicId]=useState("tech");
 const story=dispatches.find(d=>d.id===storyId)??lead;
 const topic=topics.find(t=>t.slug===topicId)??topics[0]!;
 const guest=dispatches.find(d=>d.id==="moses-bankole")!;
 return <div className="vx-editorial-route">
  <VXScrollMotion withinPage />
  <VXInteriorHero image={presentedPhoto(conferenceHighlights.find(p=>p.id==="P1066867")!)} credit="Manchester 2026 · VX editorial backdrop" variant="vx-insights-cinema">
   <p className="eyebrow text-accent">VX Insights</p><h1 className="font-display-hero text-5xl sm:text-7xl">Ideas worth<br/><span className="text-accent">exploring.</span></h1><p className="mt-6 max-w-xl text-lg">Perspectives from the VX stage, stories across our five pillars, and conversations that continue beyond the conference.</p><nav className="vx-editorial-hero-links" aria-label="Insights sections"><a href="#dispatches">Read the latest dispatches <ArrowRight size={17}/></a><a href="#headlines">Headlines</a><a href="#podcast">Podcast</a></nav>
  </VXInteriorHero>
  <section className="vx-ink-scene" id="reflections"><div className="vx-wrap">
   <SectionHeading number="01" label="VX perspectives" title="Ideas from our stage." description="Original VX reflections on the Manchester keynotes and panel. Separate from publisher headlines, and grounded in the conference record." />
   <div className="grid gap-6 md:grid-cols-3">{vxReflections.map(item => <Link key={item.slug} to="/insights/$slug" params={{slug:item.slug}} className="editorial-card overflow-hidden"><img src={getVXReflection(item.slug)?.photo.url} alt={getVXReflection(item.slug)?.photo.caption} loading="lazy" width={1200} height={630} className="aspect-[1200/630] w-full object-cover"/><div className="p-6"><p className="text-xs text-accent">VX reflection · {item.category}</p><h3 className="mt-4 font-display-x text-2xl">{item.title}</h3><p className="mt-4 text-sm text-muted-foreground">{item.description}</p><span className="mt-6 inline-flex items-center gap-2 text-sm">Read reflection <ArrowRight size={16}/></span></div></Link>)}</div>
  </div></section>
  <section className="vx-paper-scene" id="dispatches"><div className="vx-wrap">
   <header className="vx-editorial-head"><div><p className="vx-editorial-kicker">VX Dispatch</p><h2>From the stage.</h2></div><p>New perspectives from Manchester and the conversations that follow.</p></header>
   <article className="vx-news-lead" ref={storyLead} aria-live="polite" tabIndex={-1}>
     <figure className={`vx-news-lead-image ${story.id==="miracle-agholor"||story.id==="oluchi-imoh"?"is-event":"is-portrait"}`}><img src={dispatchPresentedPhoto(story)} alt={story.name} loading="lazy"/><figcaption>{dispatchPresentedPhoto(story)!==story.photo?"VX editorial backdrop":"Original VX photograph"}</figcaption></figure>
     <div className="vx-news-lead-copy"><p className="vx-editorial-kicker">{story.tag} · {story.edition}</p><h3>{story.headline}</h3><p>{story.body}</p><p className="vx-news-byline">{story.name}<br/><span>{story.role}</span></p><Link to="/highlights" className="vx-editorial-link">Explore conference highlights <ArrowRight size={18}/></Link></div>
   </article>
   <div className="vx-news-cards" aria-label="Browse VX stories">{editorialDispatches.map(d=><button type="button" key={d.id} aria-pressed={storyId===d.id} onClick={()=>{setStoryId(d.id);storyLead.current?.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});storyLead.current?.focus({preventScroll:true});}}><p>{d.tag} · {d.edition}</p><strong>{d.headline}</strong><span>{d.name}<ArrowRight size={17}/></span></button>)}</div>
  </div></section>
  <section className="vx-ink-scene" id="headlines"><div className="vx-wrap">
    <header className="vx-editorial-head"><div><p className="vx-editorial-kicker">Across our five pillars</p><h2>The world<br/>in motion.</h2></div><p>Headlines from original publishers, refreshed through the VX news feed. These are not written or endorsed by VX.</p></header>
    <nav className="vx-editorial-tabs" aria-label="Choose headline topic">{topics.map(t=><button key={t.slug} type="button" aria-pressed={topicId===t.slug} onClick={()=>setTopicId(t.slug)}>{t.pillar}</button>)}</nav>
    <div className="vx-headlines-editorial" key={topic.slug}><div><p className="vx-editorial-kicker">Original publisher</p><h3>{topic.pillar}</h3><p>{topic.source}</p><a className="vx-editorial-link" href={publisherUrls[topic.slug]} target="_blank" rel="noopener noreferrer">Visit {topic.source} <ArrowUpRight size={18}/></a></div><div aria-live="polite">{topic.items.length>0?<ol className="vx-headline-list">{topic.items.map(item=><li key={item.link}><a href={item.link} target="_blank" rel="noopener noreferrer"><span>{item.title}{item.published&&<small>{item.published}</small>}</span><ArrowUpRight size={20}/></a></li>)}</ol>:<div className="vx-news-feed-note"><h4>Read the latest coverage</h4><p>Headlines are temporarily unavailable. Read the original publisher directly.</p><a href={publisherUrls[topic.slug]} target="_blank" rel="noopener noreferrer" className="vx-editorial-link">Read the news <ArrowUpRight size={17}/></a></div>}</div></div>
  </div></section>
  <section className="vx-paper-scene" id="podcast"><div className="vx-wrap vx-feature-split"><figure className="vx-podcast-photo"><img src={brandedVoices[guest.name]??guest.photo} alt={guest.name} loading="lazy"/><figcaption>Future podcast guest · Dr. Moses Bankole · VX editorial portrait</figcaption></figure><div><p className="vx-editorial-kicker">VX Podcast · In preparation</p><h2>Keep the<br/>conversation going.</h2><p>{vxPodcast.description}</p><p>{vxPodcast.release} {guest.name}, an {guest.role}, will be among the first guests.</p><p>{academicCollaboration.publication}</p><Link to="/partners" className="vx-editorial-link">Propose a guest or topic <ArrowRight size={18}/></Link></div></div></section>
 </div>;
}
