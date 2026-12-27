import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ChevronDown, Pause, Play } from "lucide-react";
import { pillars } from "@/lib/pillars";
import { dispatches, heroVoices, nextEdition } from "@/lib/platform";
import { homepageHighlights } from "@/lib/highlights";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import audience from "@/assets/photos/conference_audience.jpg.asset.json";

export const occupiedStage = "/vx-concept/occupied-stage.webp";
const venueFilm = "/vx-concept/occupied-stage.mp4";
// Branded editorial derivatives; the archive and individual biographies retain original photographs.
export { brandedVoices } from "@/lib/presentation-photos";
import { brandedVoices, presentedPhoto, isBackdropEdited, dispatchPresentedPhoto, usesInsetStagePhoto } from "@/lib/presentation-photos";
// Open with the book launch featured in the approved design; all existing voices remain available.
const voices = [
  ...heroVoices.filter(v => v.name === "Oluchi Imoh"),
  ...heroVoices.filter(v => v.name !== "Oluchi Imoh"),
];

function motionQuery() {
  return window.matchMedia("(prefers-reduced-motion: reduce)");
}

/** The native scroll position is the only scroll timeline. No wheel handlers, scroll hijacking or
 * frame-by-frame React renders. A chapter selection synchronises the sticky scene with the document. */
export function useScrollChapters(total: number, pin: RefObject<HTMLElement | null>, stage: RefObject<HTMLElement | null>) {
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const compact = useRef(false);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 760px), (prefers-reduced-motion: reduce)");
    let frame = 0;
    function update() {
      frame = 0;
      const el = pin.current, screen = stage.current;
      if (!el || !screen || compact.current) return;
      const rect = el.getBoundingClientRect();
      const distance = Math.max(1, el.offsetHeight - screen.offsetHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / distance));
      const next = Math.min(total - 1, Math.floor(progress * total));
      if (next !== activeRef.current) { activeRef.current = next; setActive(next); }
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        screen.style.setProperty("--vx-scroll", progress.toFixed(4));
        screen.style.setProperty("--vx-chapter-progress", (progress * total - next).toFixed(4));
      }
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const onMode = () => { compact.current = media.matches; schedule(); };
    onMode();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    media.addEventListener("change", onMode);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      media.removeEventListener("change", onMode);
      cancelAnimationFrame(frame);
    };
  }, [total, pin, stage]);
  const select = useCallback((i: number) => {
    const index = (i + total) % total;
    activeRef.current = index;
    setActive(index);
    if (compact.current || !pin.current || !stage.current) return;
    const distance = Math.max(1, pin.current.offsetHeight - stage.current.offsetHeight);
    const ratio = index === 0 ? 0 : (index + .18) / total;
    window.scrollTo({ top: window.scrollY + pin.current.getBoundingClientRect().top + distance * ratio, behavior: "instant" });
  }, [total, pin, stage]);
  return { active, select };
}

export function VXCinematicHero() {
  const pin = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const { active: phase } = useScrollChapters(2, pin, stage);
  const [speakerIndex, setSpeakerIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [ambient, setAmbient] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [inView, setInView] = useState(true);
  const [hasFilm, setHasFilm] = useState(false);
  const speaker = voices[speakerIndex] ?? voices[0]!;
  const next = (speakerIndex + 1) % voices.length;
  const previous = (speakerIndex + voices.length - 1) % voices.length;

  useEffect(() => {
    const query = motionQuery();
    const allowed = !query.matches;
    setPlaying(allowed);
    setAmbient(allowed && !window.matchMedia("(max-width: 760px)").matches);
    const reduce = () => {
      if (query.matches) { setPlaying(false); setAmbient(false); }
    };
    query.addEventListener("change", reduce);
    let observer: IntersectionObserver | undefined;
    if (pin.current && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(([entry]) => setInView(!!entry?.isIntersecting), { threshold: .01 });
      observer.observe(pin.current);
    }
    return () => { query.removeEventListener("change", reduce); observer?.disconnect(); };
  }, []);
  useEffect(() => {
    if (!playing || !inView) return;
    const timer = window.setInterval(() => setSpeakerIndex(i => (i + 1) % voices.length), 8500);
    return () => window.clearInterval(timer);
  }, [playing, inView]);
  useEffect(() => {
    const clip = video.current;
    if (!clip) return;
    if (ambient && playing && inView && phase === 1 && !videoError) void clip.play().catch(() => {});
    else clip.pause();
  }, [ambient, playing, inView, phase, videoError, hasFilm]);
  const choose = (index: number) => { setPlaying(false); setSpeakerIndex((index + voices.length) % voices.length); };
  const swipe = useRef<number | null>(null);

  return (
    <section id="vx-voices" ref={pin} data-vx-cinematic className="vx-live-opening" aria-labelledby="vx-live-title">
      <div ref={stage} className={"vx-live-stage" + (phase ? " is-voice-focus" : "") + (brandedVoices[speaker.name] ? " is-branded-slide" : "")}>
        <div className="vx-live-background" aria-hidden>
          <img src={occupiedStage} onError={e=>{if(e.currentTarget.getAttribute("src")!==audience.url)e.currentTarget.src=audience.url;}} alt="" width={1920} height={1080} fetchPriority="high" />
          {ambient && !videoError && <video ref={video} src={venueFilm} poster={occupiedStage} muted loop playsInline preload="none" onCanPlay={()=>setHasFilm(true)} onError={()=>setVideoError(true)} className={hasFilm && phase === 1 ? "is-ready" : ""} />}
        </div>
        <div className="vx-live-speaker-media" aria-label="Featured speaker photograph"
          onTouchStart={e=>{swipe.current=e.touches[0]?.clientX ?? null;}}
          onTouchEnd={e=>{if(swipe.current!==null){const delta=(e.changedTouches[0]?.clientX ?? swipe.current)-swipe.current;if(Math.abs(delta)>50)choose(delta<0?next:previous);}swipe.current=null;}}>
          {voices.map((voice, index) => (
            <img key={voice.name} src={brandedVoices[voice.name] ?? voice.photo}
              alt={brandedVoices[voice.name] ? `Portrait of ${voice.name} with a branded VX backdrop` : voice.format === "stage" ? `${voice.name} on stage` : `Portrait of ${voice.name}`}
              aria-hidden={index!==speakerIndex}
              className={`vx-live-speaker-photo ${brandedVoices[voice.name] && !usesInsetStagePhoto(voice.name) ? "is-branded" : voice.format === "portrait" ? "is-portrait" : "is-stage"} ${index===speakerIndex ? "is-active" : ""}`}
              width={1600} height={900}
              loading={index===0 || index===speakerIndex || index===next ? "eager" : "lazy"} fetchPriority={index===0?"high":"low"} decoding="async" />
          ))}
        </div>
        <div className="vx-live-shade" aria-hidden />
        <div className="vx-live-inner">
          <div className="vx-live-headline">
            <p className="vx-live-kicker">{phase ? speaker.context : "VX International"}</p>
            <h1 id="vx-live-title">{phase ? speaker.theme : <>Ideas that<br />move the world.</>}</h1>
            <p className="vx-live-subtitle">{phase ? speaker.detail : "Tech Conference & Business Summit"}</p>
            {phase ? <Link to="/highlights" className="vx-text-link">Explore conference highlights</Link> : <a href="#vx2027" className="vx-text-link">Explore {nextEdition.name}</a>}
          </div>
          <div className="vx-live-nameplate" aria-live={playing?"off":"polite"}>
            <p className="vx-live-context">{speaker.context}</p>
            <h2>{speaker.name}</h2>
            <p className="vx-live-theme">{phase ? speaker.role : speaker.theme}</p>
            {"profileSlug" in speaker ? <Link to="/people/$slug" params={{slug:speaker.profileSlug}} className="vx-text-link">View profile</Link> : <Link to="/insights" className="vx-text-link">Read contribution</Link>}
          </div>
        </div>
        <div className="vx-live-footer">
          <div className="vx-live-rail" role="group" aria-label="Featured speaker carousel" onKeyDown={e=>{
            if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();choose(e.key==="ArrowLeft"?previous:next);}
          }}>
            <button type="button" aria-label="Previous VX voice" onClick={()=>choose(previous)}><ArrowLeft size={21}/></button>
            <span className="vx-live-count" role="status" aria-live={playing?"off":"polite"}>{String(speakerIndex+1).padStart(2,"0")} / {String(voices.length).padStart(2,"0")}</span>
            <div className="vx-live-ticks">
              {voices.map((v,i)=><button type="button" aria-label={`Show ${v.name}`} title={v.name} aria-pressed={i===speakerIndex} key={v.name} onClick={()=>choose(i)}><span/></button>)}
            </div>
            <button type="button" aria-label="Next VX voice" onClick={()=>choose(next)}><ArrowRight size={21}/></button>
            <button type="button" aria-label={playing?"Pause speaker rotation":"Play speaker rotation"} onClick={()=>setPlaying(p=>!p)}>{playing?<Pause size={17}/>:<Play size={17}/>}</button>
          </div>
          <a className="vx-live-scroll" href="#vx2027">Scroll to explore <ChevronDown size={17} /></a>
        </div>
        <p className="vx-live-photo-credit">{brandedVoices[speaker.name] ? "Speaker photograph · VX editorial backdrop" : "Original speaker photograph · cinematic presentation"}</p>
        <div className="vx-live-scroll-line" aria-hidden />
      </div>
    </section>
  );
}

export function VXPillarJourney() {
  const pin = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const { active, select } = useScrollChapters(pillars.length, pin, stage);
  const pillar = pillars[active] ?? pillars[0]!;
  return (
    <section id="vx-programme" ref={pin} className="vx-programme-film" data-vx-cinematic aria-labelledby="vx-programme-title">
      <div ref={stage} className="vx-programme-stage">
        <div className="vx-programme-visual">
          {pillars.map((p,i)=><img key={p.slug} src={p.image} alt={p.imageCaption} aria-hidden={active!==i} className={`vx-scene-image ${active===i?"is-active":""}`} width={1600} height={900} loading="lazy" decoding="async"/>)}
          <div className="vx-programme-visual-shade" aria-hidden />
          <header className="vx-programme-visual-title">
            <p className="vx-live-kicker">The programme</p>
            <h2 id="vx-programme-title">Beyond<br/>the stage.</h2>
          </header>
          <span className="vx-illustration-credit">{pillar.imageCaption}</span>
        </div>
        <div className="vx-programme-editorial">
          <nav className="vx-programme-tabs" aria-label="Select a VX programme pillar">
            {pillars.map((p,i)=><button type="button" aria-pressed={i===active} key={p.slug} onClick={()=>select(i)}>{p.name}</button>)}
          </nav>
          <div className="vx-programme-caption" key={pillar.slug}>
            <div><p className="vx-editorial-kicker">{pillar.name}</p><h3>{pillar.tagline}</h3></div>
            <div><p>{pillar.description}</p><p className="vx-topic-line">{pillar.topics.slice(0,3).join("  ·  ")}</p></div>
            <Link to="/pillars/$slug" params={{slug:pillar.slug}} className="vx-dark-link">Explore {pillar.name}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function VXManchesterJourney() {
  const pin = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const { active, select } = useScrollChapters(homepageHighlights.length, pin, stage);
  const photo = homepageHighlights[active] ?? homepageHighlights[0]!;
  return (
    <section ref={pin} className="vx-manchester-film" data-vx-cinematic aria-labelledby="vx-manchester-title">
      <div ref={stage} className="vx-manchester-stage">
        <div className="vx-manchester-heading vx-wrap">
          <div><p className="vx-editorial-kicker">Manchester · 10 December 2026</p><h2 id="vx-manchester-title">Ideas in motion.</h2></div>
          <Link to="/highlights" className="vx-dark-link">All conference highlights</Link>
        </div>
        <figure className="vx-memory-scene">
          <Dialog>
            <DialogTrigger asChild><button className="vx-memory-photo" type="button" aria-label={`Enlarge ${photo.title}`}>
              {homepageHighlights.map((p,i)=><img key={p.id} src={presentedPhoto(p)} alt={p.caption} aria-hidden={i!==active} className={`vx-scene-image ${i===active?"is-active":""}`} loading="lazy" width={1600} height={900} decoding="async"/>)}
            </button></DialogTrigger>
            <DialogContent className="max-h-[90svh] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto rounded-sm p-4 pt-12 sm:p-6 sm:pt-12">
              <DialogTitle>{photo.title}</DialogTitle>
              <img src={photo.url} alt={photo.caption} width={1600} height={900} className="max-h-[65svh] w-full object-contain"/>
              <DialogDescription>{photo.caption} Manchester, 10 December 2026. {isBackdropEdited(photo)?"Original conference photograph.":""}</DialogDescription>
            </DialogContent>
          </Dialog>
          <figcaption className="vx-memory-caption" key={photo.id}><h3>{photo.title}</h3><p>{photo.caption}{isBackdropEdited(photo)?" · VX editorial backdrop":""}</p></figcaption>
        </figure>
        <div className="vx-memory-rail vx-wrap" role="group" aria-label="Select Manchester conference moment">
          {homepageHighlights.map((p,i)=><button key={p.id} aria-pressed={i===active} type="button" onClick={()=>select(i)}><span/>{p.title}</button>)}
        </div>
      </div>
    </section>
  );
}

export function VXDispatches() {
  const [active,setActive] = useState(0);
  const d = dispatches[active] ?? dispatches[0]!;
  return <section className="vx-dispatch-section vx-wrap" aria-labelledby="vx-dispatch-title">
    <div className="vx-dispatch-head"><div><p className="vx-editorial-kicker">VX Insights</p><h2 id="vx-dispatch-title">Conversations<br/>that continue.</h2></div><Link to="/insights" className="vx-dark-link">Read all insights</Link></div>
    <div className="vx-dispatch-layout">
      <article className="vx-dispatch-feature" key={d.id}>
        <div className="vx-dispatch-photo"><img src={dispatchPresentedPhoto(d)} alt={d.name} width={1024} height={768} loading="lazy" decoding="async"/></div>
        <div className="vx-dispatch-feature-copy"><p className="vx-editorial-kicker">{d.edition} · {d.tag}</p><h3>{d.headline}</h3><p>{d.body}</p><span>{d.name} · {d.role}{dispatchPresentedPhoto(d)!==d.photo?" · VX editorial backdrop":""}</span></div>
      </article>
      <div className="vx-dispatch-menu" role="group" aria-label="Select a VX dispatch">
        {dispatches.map((item,i)=><button type="button" key={item.id} aria-pressed={i===active} onClick={()=>setActive(i)}>
          <span><small>{item.tag}</small><strong>{item.name}</strong></span><span className="vx-dispatch-indicator" aria-hidden>{i===active?"—":"+"}</span>
        </button>)}
      </div>
    </div>
  </section>;
}
