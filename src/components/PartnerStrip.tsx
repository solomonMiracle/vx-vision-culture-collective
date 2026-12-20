import { Link } from "@tanstack/react-router";
import tisg from "@/assets/partner_tisg.png.asset.json";
import vizionminds from "@/assets/partner_vizionminds.png.asset.json";
import mmu from "@/assets/partner_mmu.png.asset.json";
import joshmetro from "@/assets/partner-joshmetro.jpg.asset.json";
import tochbliz from "@/assets/partner-tochbliz.jpg.asset.json";
import { alliancePartner, assetCouncilPartner, technologyPartners, culturalPartner } from "@/lib/platform";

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
  {
    src: joshmetro.url,
    alt: "JoshMetro Ltd",
  },
  {
    src: tochbliz.url,
    alt: "Tochbliz Technologies Ltd",
  },
];

/** Repeated so the strip can flow without ever showing an empty end. */
const COPIES = 4;

/** Partner and sponsor marks, flowing below the footer on every page. */
export function PartnerStrip() {
  return (
    <section className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 pb-9 pt-14 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow text-muted-foreground">Partners &amp; sponsors</p>
          <p className="mt-3 max-w-md text-sm text-foreground/60">
            Organisations that work with VX to bring our summits to the world.
          </p>
        </div>
        <Link
          to="/partners"
          className="shrink-0 text-sm font-medium text-primary transition-opacity hover:opacity-80"
        >
          Become a partner
        </Link>
      </div>

      <a href={alliancePartner.url} target="_blank" rel="noopener noreferrer" className="mx-auto mb-9 flex w-fit max-w-full flex-col items-center gap-3 px-6 text-center transition-opacity hover:opacity-80 sm:flex-row sm:text-left">
        <img src={alliancePartner.logo} alt="ASSET Vizion Alliance emblem" width={1160} height={320} loading="lazy" className="h-auto w-52 object-contain" />
        <span><span className="block font-display-x text-lg">{alliancePartner.name}</span><span className="mt-1 block text-xs text-muted-foreground">{alliancePartner.designation}</span></span>
      </a>
      <a href={assetCouncilPartner.url} target="_blank" rel="noopener noreferrer" className="mx-auto mb-9 flex w-fit max-w-full flex-col items-center gap-3 px-6 text-center transition-opacity hover:opacity-80 sm:flex-row sm:text-left">
        <img src={assetCouncilPartner.logo} alt="ASSET Council logo" width={600} height={150} loading="lazy" className="h-auto w-52 object-contain" />
        <span><span className="block font-display-x text-lg">{assetCouncilPartner.name}</span><span className="mt-1 block text-xs text-muted-foreground">{assetCouncilPartner.designation}</span></span>
      </a>
      <div className="mx-auto mb-9 flex max-w-7xl flex-wrap justify-center gap-x-10 gap-y-4 px-6">
        {technologyPartners.map((partner) => (
          <a key={partner.name} href={partner.url} target="_blank" rel="noopener noreferrer" className="font-display-x text-lg transition-opacity hover:opacity-80">{partner.name}</a>
        ))}
      </div>
      <div className="vx-marquee-mask pb-14">
        <a href={culturalPartner.url} target="_blank" rel="noopener noreferrer" className="mx-auto mb-9 block w-fit max-w-full px-6 text-center text-sm transition-opacity hover:opacity-80">
          <span className="block text-xs text-muted-foreground">{culturalPartner.designation}</span>
          <span className="mt-2 block font-display-x text-lg">{culturalPartner.name}</span>
        </a>
        <div className="vx-marquee-track items-center">
          {Array.from({ length: COPIES }).map((_, copy) =>
            partners.map((p) => (
              <img
                key={`${copy}-${p.alt}`}
                src={p.src}
                alt={p.alt}
                loading="lazy"
                aria-hidden={copy > 0}
                className="mr-14 h-12 w-52 shrink-0 object-contain opacity-90 transition-opacity duration-300 hover:opacity-100 md:h-16 md:w-60"
              />
            )),
          )}
        </div>
      </div>
    </section>
  );
}
