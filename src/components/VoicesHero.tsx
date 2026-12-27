import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Play, Pause } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { heroVoices } from "@/lib/platform";
import vxLogo from "@/assets/vx-logo.png.asset.json";

export function VoicesHero({ opening = false }: { opening?: boolean } = {}) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlaying(!motion.matches);
    const stopIfReduced = () => { if (motion.matches) setPlaying(false); };
    motion.addEventListener("change", stopIfReduced);
    return () => motion.removeEventListener("change", stopIfReduced);
  }, []);
  useEffect(() => {
    if (!api) return;
    const select = () => setCurrent(api.selectedScrollSnap());
    const stop = () => setPlaying(false);
    select();
    api.on("select", select);
    api.on("reInit", select);
    api.on("pointerDown", stop);
    return () => { api.off("select", select); api.off("reInit", select); api.off("pointerDown", stop); };
  }, [api]);
  useEffect(() => {
    if (!api || !playing) return;
    const timer = window.setInterval(() => api.scrollNext(), 8000);
    return () => window.clearInterval(timer);
  }, [api, playing]);

  return (
    <section className={`voices-hero ${opening ? "vx-opening-voices" : "bg-ink text-ink-foreground"}`} aria-labelledby="vx-voices-title">
      <div className={opening ? "vx-opening-voices-inner" : "mx-auto grid max-w-7xl gap-8 px-6 py-9 sm:py-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-12 lg:py-14"}>
        {!opening && <div className="min-w-0">
          <p className="eyebrow flex items-center gap-3 text-accent"><span className="h-2 w-2 bg-primary" aria-hidden />Voices of VX</p>
          <h2 id="vx-voices-title" className="vx-voices-editorial-title mt-5 font-display-hero">The people.<br /><span className="text-accent">The ideas.</span></h2>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base">Meet the people connecting innovation, trust and enterprise. Explore their ideas, contributions and what comes next.</p>
          <Button asChild variant="outline" className="mt-7 rounded-sm"><Link to="/team">Meet the VX team</Link></Button>

        </div>}
        <Carousel opts={{ loop: true }} setApi={setApi} className="order-first min-w-0 lg:order-none" aria-label="Voices of VX"
          onFocusCapture={() => setPlaying(false)}
          onMouseEnter={() => { if (opening) setPlaying(false); }}
          onKeyDownCapture={(event) => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault(); setPlaying(false);
              if (event.key === "ArrowLeft") api?.scrollPrev(); else api?.scrollNext();
            }
          }}>
          <div className="vx-voice-bar mb-4 flex items-center justify-between gap-3 pb-3">
            {opening ? <h2 id="vx-voices-title" className="font-medium text-base">Voices of VX</h2> : <p className="eyebrow text-accent">The people. The ideas.</p>}
            <span className="font-mono text-xs text-muted-foreground" role="status" aria-live={playing ? "off" : "polite"}>{String(current + 1).padStart(2, "0")} / {String(heroVoices.length).padStart(2, "0")}</span>
          </div>
          <CarouselContent aria-live={playing ? "off" : "polite"}>
            {heroVoices.map((voice, index) => (
              <CarouselItem key={voice.name} inert={current !== index} aria-label={`${index + 1} of ${heroVoices.length}: ${voice.name}`}>
                <article className="h-full overflow-hidden bg-ink">
                  <div className="voices-hero-photo relative bg-ink">
                    <img src={voice.photo} alt={"imageAlt" in voice ? voice.imageAlt : voice.format === "stage" ? `${voice.name} at the VX Manchester conference` : `Portrait of ${voice.name}`} width={1200} height={900} fetchPriority={index === 0 ? "high" : "low"} loading={index === 0 ? "eager" : "lazy"} className={`h-full w-full ${voice.format === "stage" ? "object-cover" : "object-contain"}`} />
                    {"profileSlug" in voice && voice.profileSlug === "miracle-agholor" && (
                      <div className="pointer-events-none absolute right-3 top-3 bg-ink/90 px-3 py-2 sm:right-4 sm:top-4">
                        <img src={vxLogo.url} alt="VX" width={72} height={48} loading="lazy" fetchPriority="low" className="h-9 w-14 object-contain sm:h-12 sm:w-[72px]" />
                      </div>
                    )}
                  </div>
                  <div className="voices-hero-caption flex flex-col pt-5 sm:pt-6">
                    <p className="font-mono text-[0.6rem] uppercase tracking-wider text-accent">{voice.context}</p>
                    <h3 className="mt-3 font-display-x text-2xl sm:text-3xl">{voice.theme}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{voice.detail}</p>
                    <div className="vx-voice-identity mt-auto flex items-end justify-between gap-4 pt-5">
                      <div className="min-w-0"><h3 className="font-medium">{voice.name}</h3><p className="mt-1 text-xs leading-relaxed text-accent">{voice.role}</p></div>
                      {"profileSlug" in voice ? <Link to="/people/$slug" params={{ slug: voice.profileSlug }} aria-label={`Read ${voice.name}’s profile`} className="shrink-0 text-accent underline underline-offset-4"><ArrowRight className="h-5 w-5" aria-hidden /></Link> : <Link to="/insights" aria-label={`Explore ${voice.name}’s contribution`} className="shrink-0 text-accent underline underline-offset-4"><ArrowRight className="h-5 w-5" aria-hidden /></Link>}
                    </div>
                  </div>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="vx-voice-controls mt-4 flex items-center gap-3">
            <Button type="button" variant="ghost" size="icon" className="h-11 w-11 rounded-none text-accent hover:bg-accent/10 hover:text-ink-foreground" aria-label="Previous VX voice" disabled={!api} onClick={() => { setPlaying(false); api?.scrollPrev(); }}><ArrowLeft aria-hidden /></Button>
            <Button type="button" variant="ghost" size="icon" className="h-11 w-11 rounded-none text-accent hover:bg-accent/10 hover:text-ink-foreground" aria-label="Next VX voice" disabled={!api} onClick={() => { setPlaying(false); api?.scrollNext(); }}><ArrowRight aria-hidden /></Button>
            {opening && <Button type="button" variant="ghost" size="icon" className="h-11 w-11 rounded-none text-accent" aria-label={playing ? "Pause speaker rotation" : "Play speaker rotation"} onClick={()=>setPlaying(p=>!p)}>{playing ? <Pause size={17}/> : <Play size={17}/>}</Button>}
            {opening && <Link to="/highlights" className="ml-auto text-sm font-medium text-accent underline underline-offset-4">Manchester highlights</Link>}
          </div>
        </Carousel>
      </div>
    </section>
  );
}