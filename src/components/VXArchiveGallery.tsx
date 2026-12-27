import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, ChevronDown } from "lucide-react";
import { curatedHighlights, recentArchivePhotos } from "@/lib/highlights";
import { presentedPhoto, isBackdropEdited } from "@/lib/presentation-photos";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

const filters = [
  ["all", "All highlights"], ["speaking", "On stage"], ["panels", "Expert panel"],
  ["awards", "Awards & honours"], ["books", "Books"], ["community", "Connections"],
] as const;
type Filter = typeof filters[number][0];
type Photo = (typeof curatedHighlights)[number];
const categories: Record<string,string> = {speaking:"Keynote",panels:"Expert panel",awards:"Recognition",books:"Book launch",community:"Connections"};
const isRecent = (photo:Photo) => recentArchivePhotos.some(p => p.id === photo.id);

export function VXArchiveGallery() {
  const [filter, setFilter] = useState<Filter>("all");
  const [limit, setLimit] = useState(6);
  const [selected, setSelected] = useState<number|null>(null);
  const [original, setOriginal] = useState(false);
  const opener=useRef<HTMLButtonElement|null>(null);
  const photos = filter === "all" ? curatedHighlights : curatedHighlights.filter(p => p.category === filter);
  const photo = selected === null ? null : photos[selected] ?? null;
  const move = (direction:number) => {
    setOriginal(false);
    setSelected(i => i === null ? null : (i + direction + photos.length) % photos.length);
  };
  return <section id="archive" className="vx-archive-scene vx-archive-editorial" data-vx-cinematic>
    <div className="vx-wrap">
      <header className="vx-editorial-head"><div><p className="vx-editorial-kicker">Manchester 2026</p><h2>Moments that<br/>made VX.</h2></div><p>Keynotes, conversations and recognition. Browse a curated collection from the conference and open each photograph to see the full image.</p></header>
      <nav aria-label="Filter photographs" className="vx-editorial-tabs vx-archive-filters">{filters.map(([value, label]) => <button type="button" key={value} aria-pressed={filter === value} onClick={() => {setFilter(value);setLimit(6);}}>{label}</button>)}</nav>
      <div className="vx-gallery-grid" key={filter}>
        {photos.slice(0,limit).map((p,i)=><article className="vx-gallery-card" key={p.id}>
          <button className="vx-gallery-image" type="button" onClick={e=>{opener.current=e.currentTarget;setOriginal(false);setSelected(i);}} aria-label={`View ${p.title}`}>
            <img src={presentedPhoto(p)} alt={p.caption} loading="lazy" decoding="async"/>
            <span aria-hidden="true"><Expand size={19}/></span>
          </button>
          <div className="vx-gallery-copy"><p className="vx-editorial-kicker">{categories[p.category]}</p><h3>{p.title}</h3><p>{p.caption}</p>{isBackdropEdited(p)&&<small>VX editorial backdrop</small>}</div>
        </article>)}
      </div>
      <div className="vx-gallery-bottom"><p>{Math.min(limit,photos.length)} of {photos.length} photographs</p>{photos.length>limit&&<button type="button" className="vx-gallery-more" onClick={()=>setLimit(n=>n+6)}>Show more photographs <ChevronDown size={19}/></button>}</div>
      <Dialog open={selected!==null} onOpenChange={open=>{if(!open){setSelected(null);setOriginal(false);}}}>
        {photo&&<DialogContent className="vx-gallery-dialog max-h-[94svh] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto rounded-sm p-5 pt-12" onCloseAutoFocus={e=>{e.preventDefault();opener.current?.focus();}} onKeyDown={e=>{if(e.key==="ArrowLeft"){e.preventDefault();move(-1)}if(e.key==="ArrowRight"){e.preventDefault();move(1)}}}>
          <DialogTitle>{photo.title}</DialogTitle>
          <img src={original?photo.url:presentedPhoto(photo)} alt={photo.caption} className="max-h-[60svh] w-full object-contain bg-ink"/>
          <DialogDescription>{photo.caption} {isRecent(photo)?"VX photo collection.":"Manchester, 10 December 2026."} {isBackdropEdited(photo)&&!original?"Editorial backdrop adapted from VX branding.":""}</DialogDescription>
          <div className="vx-gallery-dialog-actions">
            {isBackdropEdited(photo)&&<button type="button" onClick={()=>setOriginal(v=>!v)}>{original?"View branded photograph":"View original photograph"}</button>}
            <div className="vx-archive-controls"><span>{(selected??0)+1} / {photos.length}</span><button type="button" onClick={()=>move(-1)} aria-label="Previous photograph"><ArrowLeft/></button><button type="button" onClick={()=>move(1)} aria-label="Next photograph"><ArrowRight/></button></div>
          </div>
        </DialogContent>}
      </Dialog>
    </div>
  </section>;
}
