import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { conferenceHighlights } from "@/lib/highlights";
import { presentedPhoto } from "@/lib/presentation-photos";
import { CONTACT_EMAIL, partnerOpportunities } from "@/lib/platform";
import expoPhoto from "@/assets/photos/engineering_expo.jpg";

const participation = [
  {label:"Speak", title:"Share your perspective.", detail:partnerOpportunities[2].detail, photo:presentedPhoto(conferenceHighlights.find(p=>p.id==="sunday-ekpo-keynote")!), credit:"Dr. Sunday Ekpo · VX editorial backdrop", alt:"Dr. Sunday Ekpo addressing the VX audience", cta:"Enquire about speaking", subject:"VX speaking opportunity"},
  {label:"Exhibit", title:"Put your work centre stage.", detail:partnerOpportunities[1].detail, photo:expoPhoto, credit:"Engineering exhibition · sector imagery", alt:"Engineering and robotics equipment displayed at an exhibition", cta:"Enquire about exhibiting", subject:"VX exhibition opportunity"},
  {label:"Partner", title:"Build something together.", detail:"Collaborate on sponsorship, research, exhibitions or creative projects that connect people across industries and borders.", photo:"/vx-archive/410970.webp", credit:"VX conference photography collection", alt:"Two VX delegates shaking hands", cta:"Enquire about partnerships", subject:"VX partnership opportunity"},
] as const;

export function VXParticipation(){
  const [active,setActive]=useState(0);
  const selected=participation[active]!;
  return <section className="vx-participation" id="participate" aria-labelledby="vx-participation-title" data-vx-cinematic>
    <div className="vx-wrap">
      <header className="vx-participation-title">
        <div><p className="vx-live-kicker">Take part in VX 2027</p><h2 id="vx-participation-title">Speak. Exhibit.<br/><span>Partner.</span></h2></div>
        <p>Bring your ideas, research, company or creative practice to the international stage. The next edition is in planning.</p>
      </header>
      <div className="vx-participation-layout">
        <div className="vx-participation-controls">
          <div className="vx-participation-choices" aria-label="Choose how to take part">
            {participation.map((item,i)=><button key={item.label} type="button" onClick={()=>setActive(i)} aria-pressed={active===i}><span>{item.label}</span><span aria-hidden="true">{active===i?"−":"+"}</span></button>)}
          </div>
          <div className="vx-participation-detail" key={selected.label} aria-live="polite"><h3>{selected.title}</h3><p>{selected.detail}</p><a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(selected.subject)}`} className="vx-red-button vx-participation-cta">{selected.cta}</a></div>
        </div>
        <figure className="vx-participation-feature">
          <div className="vx-participation-media">
            {participation.map((item,i)=><img key={item.label} src={item.photo} alt={item.alt} aria-hidden={active!==i} className={active===i?"is-active":""} loading="lazy" decoding="async"/>)}
          </div>
          <figcaption>{selected.credit}</figcaption>
        </figure>
      </div>
      <div className="vx-participation-footer"><Link className="vx-text-link" to="/partners">Explore all partnership opportunities</Link><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></div>
    </div>
  </section>;
}
