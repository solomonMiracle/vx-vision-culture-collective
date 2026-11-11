import { Link } from "@tanstack/react-router";
import tisg from "@/assets/partner_tisg.png.asset.json";
import vizionminds from "@/assets/partner_vizionminds.png.asset.json";
import mmu from "@/assets/partner_mmu.png.asset.json";

const partners = [
  {
    src: tisg.url,
    alt: "TISG, Sustainable Integrated Sensing and Communication",
  },
  {
    src: vizionminds.url,
    alt: "VizionMinds Technology",
  },
  {
    src: mmu.url,
    alt: "Manchester Metropolitan University",
  },
];

/** Partner and sponsor marks, shown below the footer on every page. */
export function PartnerStrip() {
  return (
    <section className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 px-6 py-14 lg:flex-row lg:justify-between lg:gap-16">
        <div className="text-center lg:text-left">
          <p className="eyebrow text-muted-foreground">Partners &amp; sponsors</p>
          <p className="mt-3 max-w-xs text-sm text-foreground/60">
            Organisations that work with VX to bring our summits to the world.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-14 gap-y-9 lg:justify-end">
          {partners.map((p) => (
            <img
              key={p.alt}
              src={p.src}
              alt={p.alt}
              loading="lazy"
              className="h-10 w-auto opacity-70 transition-opacity duration-300 hover:opacity-100 md:h-11"
            />
          ))}
        </div>
        <Link
          to="/about"
          className="shrink-0 text-sm font-medium text-primary transition-opacity hover:opacity-80 lg:text-right"
        >
          Become a partner
        </Link>
      </div>
    </section>
  );
}
