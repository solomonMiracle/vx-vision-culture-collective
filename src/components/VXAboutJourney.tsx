import { useRef } from "react";
import { useScrollChapters } from "@/components/VXCinematicExperience";
import { conferenceHighlights } from "@/lib/highlights";
import { presentedPhoto, isBackdropEdited } from "@/lib/presentation-photos";
const photo = (id:string) => conferenceHighlights.find(p=>p.id===id)!;
const chapters = [
  {name:"Vision",title:"See beyond the present.",body:"We connect research, enterprise and creative practice to discover what comes next.",photo:photo("miracle-keynote-trust")},
  {name:"Experience",title:"Bring ideas to life.",body:"Keynotes, exhibitions, demonstrations and conversations connect knowledge with practice.",photo:photo("expert-panel-chidiogo-maduka")},
  {name:"Expectation",title:"Create opportunity.",body:"We make connections between founders, researchers, investors and institutions across borders.",photo:photo("410970")},
  {name:"Expression",title:"Give creativity a stage.",body:"Books, art, culture and fashion are part of the same conversation about our future.",photo:photo("P1066871")},
];
export function VXAboutJourney(){
 const pin=useRef<HTMLElement>(null),stage=useRef<HTMLDivElement>(null);
 const {active,select}=useScrollChapters(chapters.length,pin,stage);
 const chapter=chapters[active]!;
 return <section className="vx-about-journey" ref={pin} data-vx-cinematic aria-label="The meaning of VX">
  <div ref={stage} className="vx-about-stage">
   <div className="vx-about-visual">{chapters.map((c,i)=><img src={presentedPhoto(c.photo)} alt={c.photo.caption} aria-hidden={i!==active} className={i===active?"is-active":""} key={c.name} loading="lazy"/>)}<div className="vx-story-shade"/><p className="vx-photo-label">{active===2?"VX photo collection":isBackdropEdited(chapter.photo)?"Manchester 2026 · VX editorial backdrop":"Manchester 2026 · Original VX photograph"}</p></div>
   <div className="vx-about-overlay vx-wrap"><p className="vx-editorial-kicker">What VX stands for</p><div key={chapter.name} className="vx-chapter-copy"><h2>{chapter.name}.</h2><h3>{chapter.title}</h3><p>{chapter.body}</p></div><nav className="vx-editorial-tabs" aria-label="The four meanings of VX">{chapters.map((c,i)=><button type="button" key={c.name} aria-pressed={i===active} onClick={()=>select(i)}>{c.name}</button>)}</nav></div>
  </div>
 </section>;
}
