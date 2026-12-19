import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { destinations } from "@/lib/platform";

export function DestinationCarousel() {
  const [api, setApi] = useState<CarouselApi>();
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlaying(!preference.matches);
    const onChange = () => setPlaying(!preference.matches);
    preference.addEventListener("change", onChange);
    return () => preference.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    const stop = () => setPlaying(false);
    onSelect();
    api.on("select", onSelect);
    api.on("pointerDown", stop);
    api.on("reInit", onSelect);
    return () => {
      api.off("select", onSelect);
      api.off("pointerDown", stop);
      api.off("reInit", onSelect);
    };
  }, [api]);

  useEffect(() => {
    if (!api || !playing) return;
    const timer = window.setInterval(() => api.scrollNext(), 5000);
    return () => window.clearInterval(timer);
  }, [api, playing]);

  return (
    <section className="mt-16 border-y border-border bg-ink py-8 md:mt-20 md:py-10" aria-label="Where VX is going">
      <div className="mx-auto max-w-7xl px-6">
        <Carousel
          opts={{ align: "start", loop: true }}
          setApi={setApi}
          aria-label="VX destinations"
          onFocusCapture={(event) => {
            if (event.target.getAttribute("data-carousel-playback") !== "true") setPlaying(false);
          }}
          onKeyDownCapture={(event) => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              setPlaying(false);
              if (event.key === "ArrowLeft") api?.scrollPrev();
              else api?.scrollNext();
            }
          }}
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="eyebrow text-accent">The VX journey</p>
              <p className="mt-2 text-sm text-muted-foreground">Manchester was the beginning. Birmingham is under consideration for 2027.</p>
            </div>
            <div className="flex items-center gap-2">
              <Button type="button" variant="outline" size="icon" aria-label="Previous destination" disabled={!api} onClick={() => { setPlaying(false); api?.scrollPrev(); }}><ArrowLeft aria-hidden /></Button>
              <Button type="button" variant="outline" className="min-w-24" data-carousel-playback="true" disabled={!api} onClick={() => setPlaying(value => !value)}>
                {playing ? <Pause aria-hidden /> : <Play aria-hidden />}{playing ? "Pause carousel" : "Play carousel"}
              </Button>
              <Button type="button" variant="outline" size="icon" aria-label="Next destination" disabled={!api} onClick={() => { setPlaying(false); api?.scrollNext(); }}><ArrowRight aria-hidden /></Button>
            </div>
          </div>
          <CarouselContent aria-live={playing ? "off" : "polite"}>
            {destinations.map((destination, index) => (
              <CarouselItem key={destination.place} className="basis-[88%] sm:basis-1/2 lg:basis-1/3" aria-label={`${index + 1} of ${destinations.length}: ${destination.place}`}>
                <article className={`editorial-card min-h-48 border-t-2 p-6 ${destination.place === "Birmingham" ? "border-t-accent" : "border-t-primary"}`}>
                  <div className="flex items-center justify-between gap-3 font-mono text-xs text-muted-foreground"><span className="text-accent">{String(index + 1).padStart(2, "0")}</span><span>{destination.country}</span></div>
                  <h3 className="mt-6 font-display-hero text-3xl uppercase sm:text-4xl">{destination.place}</h3>
                  <p className="mt-4 text-sm text-accent">{destination.status}</p>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>
          <p className="mt-5 font-mono text-xs text-muted-foreground" role="status">Destination {current + 1} of {destinations.length}</p>
        </Carousel>
      </div>
    </section>
  );
}