import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Pause, Play } from "lucide-react";
import tisg from "@/assets/partner_tisg.png.asset.json";
import vizionminds from "@/assets/partner_vizionminds.png.asset.json";
import mmu from "@/assets/partner_mmu.png.asset.json";
import joshmetro from "@/assets/partner-joshmetro.jpg.asset.json";
import tochbliz from "@/assets/partner-tochbliz.jpg.asset.json";
import { alliancePartner, assetCouncilPartner, technologyPartners, culturalPartner } from "@/lib/platform";

type PartnerMark = { name: string; src?: string; designation?: string; url?: string };

/* Use the original marks where we have them; text names are intentional when no verified logo is supplied. */
const partners: PartnerMark[] = [
  { name: alliancePartner.name, src: alliancePartner.logo, designation: alliancePartner.designation, url: alliancePartner.url },
  { name: assetCouncilPartner.name, src: assetCouncilPartner.logo, designation: assetCouncilPartner.designation, url: assetCouncilPartner.url },
  { name: "TISG", src: tisg.url },
  { name: "VizionMinds Technology", src: vizionminds.url },
  { name: "Manchester Metropolitan University", src: mmu.url },
  ...technologyPartners.map(p => ({ name: p.name, url: p.url })),
  { name: "JoshMetro Ltd", src: joshmetro.url },
  { name: "Tochbliz Technologies Ltd", src: tochbliz.url },
  { name: culturalPartner.name, designation: culturalPartner.designation, url: culturalPartner.url },
];

function PartnerMarkContent({ partner }: { partner: PartnerMark }) {
  return (
    <>
      {partner.src ? <img src={partner.src} alt={partner.name} loading="lazy" decoding="async" /> : <span className="vx-partner-wordmark">{partner.name}</span>}
      {partner.designation && partner.src && <span className="vx-partner-name" aria-hidden="true">{partner.name}</span>}
      {partner.designation && <span className="vx-partner-role">{partner.designation}</span>}
    </>
  );
}

/** One continuous, real horizontal scroll. The second sequence provides a seamless wrap;
 * the original sequence is the only one in the accessibility tree and keyboard tab order. */
export function PartnerStrip() {
  const viewport = useRef<HTMLDivElement>(null);
  const sequence = useRef<HTMLUListElement>(null);
  const [playing, setPlaying] = useState(false);
  const [interaction, setInteraction] = useState(false);
  const pointerInside = useRef(false);
  const focusInside = useRef(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlaying(!motion.matches);
    const change = () => setPlaying(!motion.matches);
    motion.addEventListener("change", change);
    return () => motion.removeEventListener("change", change);
  }, []);

  useEffect(() => {
    const el = viewport.current, run = sequence.current;
    if (!el || !run || !playing || interaction) return;
    let visible = true, frame = 0, last = 0, fraction = 0;
    let period = run.offsetWidth;
    const resize = () => { period = run.offsetWidth; };
    let resizeObserver: ResizeObserver | undefined;
    if ("ResizeObserver" in window) { resizeObserver = new ResizeObserver(resize); resizeObserver.observe(run); }
    window.addEventListener("resize", resize, { passive: true });
    const tick = (now: number) => {
      frame = 0;
      if (!visible || document.hidden) { last = 0; return; }
      if (last && period > 0) {
        fraction += Math.min(now - last, 50) * .052;
        const dx = Math.floor(fraction);
        if (dx > 0) {
          fraction -= dx;
          const next = el.scrollLeft + dx;
          el.scrollLeft = next >= period ? next - period : next;
        }
      }
      last = now;
      frame = requestAnimationFrame(tick);
    };
    const start = () => { if (!frame && visible && !document.hidden) { last = 0; frame = requestAnimationFrame(tick); } };
    const stop = () => { if (frame) cancelAnimationFrame(frame); frame = 0; last = 0; };
    let observer: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(([entry]) => { visible = !!entry?.isIntersecting; if (visible) start(); else stop(); }, { threshold: .01 });
      observer.observe(el);
    }
    const onVisibility = () => { if (document.hidden) stop(); else start(); };
    document.addEventListener("visibilitychange", onVisibility);
    start();
    return () => {
      stop(); observer?.disconnect(); resizeObserver?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", resize);
    };
  }, [playing, interaction]);

  const updateInteraction = () => setInteraction(pointerInside.current || focusInside.current);
  return (
    <section data-vx-partners data-vx-cinematic className="vx-partner-carousel" aria-labelledby="vx-partner-heading">
      <div className="vx-partner-heading vx-end-wrap">
        <div>
          <h2 id="vx-partner-heading">Partners &amp; sponsors</h2>
          <p>Organisations that work with VX to bring our summits to the world.</p>
        </div>
        <div className="vx-partner-actions">
          <Link to="/partners">Become a partner</Link>
          <button type="button" onClick={() => setPlaying(p => !p)} aria-label={playing ? "Pause partner carousel" : "Play partner carousel"}>
            {playing ? <Pause size={17} aria-hidden /> : <Play size={17} aria-hidden />}
          </button>
        </div>
      </div>
      <div className="vx-partner-viewport" ref={viewport} tabIndex={0} aria-label="Partner and sponsor carousel"
        onPointerEnter={e => { if (e.pointerType !== "touch") { pointerInside.current = true; updateInteraction(); } }}
        onPointerLeave={() => { pointerInside.current = false; updateInteraction(); }}
        onFocus={() => { focusInside.current = true; updateInteraction(); }}
        onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node)) { focusInside.current = false; updateInteraction(); } }}
        onTouchStart={() => { pointerInside.current = true; updateInteraction(); }}
        onTouchEnd={() => { pointerInside.current = false; updateInteraction(); }}
        onTouchCancel={() => { pointerInside.current = false; updateInteraction(); }}
        onKeyDown={e => { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); e.currentTarget.scrollBy({ left: (e.key === "ArrowRight" ? 1 : -1) * 256, behavior: "instant" }); } }}>
        <div className="vx-partner-track">
          {[0, 1].map(copy => (
            <ul key={copy} ref={copy === 0 ? sequence : undefined} className="vx-partner-sequence" aria-hidden={copy === 1 || undefined}>
              {partners.map(partner => (
                <li key={partner.name} className="vx-partner-mark">
                  {partner.url
                    ? <a href={partner.url} target="_blank" rel="noopener noreferrer" tabIndex={copy === 1 ? -1 : undefined}><PartnerMarkContent partner={partner}/></a>
                    : <span><PartnerMarkContent partner={partner}/></span>}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
