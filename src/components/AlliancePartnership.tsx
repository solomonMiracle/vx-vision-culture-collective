import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { alliancePartner } from "@/lib/platform";

export function AlliancePartnership() {
  return (
    <section aria-labelledby="alliance-partnership-title" className="border-y border-border bg-ink py-14 md:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 md:grid-cols-[1fr_1.3fr] md:gap-16">
        <a href={alliancePartner.url} target="_blank" rel="noopener noreferrer" className="block transition-opacity hover:opacity-80">
          <img src={alliancePartner.logo} alt="ASSET Vizion Alliance emblem" width={1160} height={320} loading="lazy" className="h-auto w-full max-w-md" />
          <span className="mt-5 block font-display-x text-2xl">{alliancePartner.name}</span>
          <span className="mt-2 block text-sm text-accent">{alliancePartner.designation}</span>
        </a>
        <div>
          <p className="eyebrow text-accent">Research and innovation collaboration</p>
          <h2 id="alliance-partnership-title" className="mt-4 font-display-x text-3xl sm:text-4xl">Connecting knowledge.<br /><span className="text-accent">Creating opportunity.</span></h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">{alliancePartner.description}</p>
          <div className="mt-6 flex flex-wrap gap-x-7 gap-y-4 text-sm font-medium">
            <Link to="/partners" hash="academic-collaboration" className="inline-flex items-center gap-2 text-accent">Explore the collaboration <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            <a href={alliancePartner.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-foreground">Visit the Alliance <ArrowUpRight className="h-4 w-4" aria-hidden /></a>
          </div>
        </div>
      </div>
    </section>
  );
}