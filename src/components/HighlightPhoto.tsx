import { Expand } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import type { conferenceHighlights } from "@/lib/highlights";

type Photo = (typeof conferenceHighlights)[number];

export function HighlightPhoto({ photo }: { photo: Photo }) {
  return (
    <Dialog>
      <figure className="editorial-card overflow-hidden">
        <DialogTrigger asChild>
          <button type="button" aria-label={`Enlarge ${photo.title.toLowerCase()}`} className="group relative block w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2">
            <img src={photo.url} alt={photo.caption} width={1600} height={900} loading="lazy" className="aspect-video w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
            <span className="absolute bottom-3 right-3 rounded-sm border border-foreground/20 bg-ink/80 p-2 text-foreground" aria-hidden><Expand className="h-4 w-4" /></span>
          </button>
        </DialogTrigger>
        <figcaption className="p-5">
          <p className="font-mono text-[0.65rem] uppercase tracking-wider text-accent">Manchester · 10 December 2026</p>
          <h3 className="mt-2 font-display-x text-xl">{photo.title}</h3>
        </figcaption>
      </figure>
      <DialogContent className="max-h-[90svh] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto rounded-sm p-4 pt-12 sm:p-6 sm:pt-12">
        <DialogTitle className="font-display-x text-xl">{photo.title}</DialogTitle>
        <img src={photo.url} alt={photo.caption} width={1600} height={900} className="max-h-[65svh] w-full object-contain" />
        <DialogDescription>{photo.caption} Manchester, 10 December 2026.</DialogDescription>
      </DialogContent>
    </Dialog>
  );
}
