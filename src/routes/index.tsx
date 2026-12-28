import { createFileRoute, Link } from "@tanstack/react-router";
import { VXParticipation } from "@/components/VXParticipation";
import founderPortrait from "@/assets/miracle_agholor.png.asset.json";
import editionPhoto from "@/assets/highlights/miracle-keynote-trust.webp.asset.json";
import { presentedPhoto } from "@/lib/presentation-photos";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { nextEdition, destinations } from "@/lib/platform";
import { VXCinematicHero, VXPillarJourney, VXManchesterJourney, VXDispatches } from "@/components/VXCinematicExperience";
import { shareImageMeta } from "@/lib/seo";
import { VXScrollMotion } from "@/components/VXScrollMotion";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "VX | Tech Conferences, Business Summits & Partnerships" },
      {
        name: "description",
        content:
          "VX connects technology, business and research through international conferences and summits. Explore VX 2027 sponsorship, exhibition and innovation partnerships, plus Manchester conference highlights.",
      },
      { property: "og:title", content: "VX | Tech Conferences, Business Summits & Partnerships" },
      {
        property: "og:description",
        content:
          "VX connects technology, business and research through international conferences and summits. Explore VX 2027 sponsorship, exhibition and innovation partnerships, plus Manchester conference highlights.",
      },
      {
        name: "keywords",
        content:
          "VX, VX Summit, VXSummit, VX International Tech Conferences and Business Summits, tech conferences, business summits, tech conference UK, VX 2027, tech conference sponsorship, Manchester tech conference, Miracle Agholor, Michael Ejim, Sunday Ekpo",
      },
      { name: "twitter:title", content: "VX | Tech Conferences, Business Summits & Partnerships" },
      {
        name: "twitter:description",
        content:
          "VX connects technology, business and research through international conferences and summits. Explore VX 2027 sponsorship, exhibition and innovation partnerships, plus Manchester conference highlights.",
      },
      { property: "og:url", content: "https://vxsummit.com/" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareImageMeta(),
      { name: "google-site-verification", content: "n-5JkFFCNZ0zaGf0YMDTccjBQ9VGBkqmTWFSValfQ1A" },
    ],
    links: [{ rel: "canonical", href: "https://vxsummit.com/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": "https://vxsummit.com/#website",
              name: "VX International Tech Conferences and Business Summits",
              alternateName: [
                "VX",
                "VX Summit",
                "VXSummit",
                "VX Tech Conferences",
                "VX Business Summits",
                "VX Tech Conferences and Business Summits",
              ],
              url: "https://vxsummit.com/",
              publisher: { "@id": "https://vxsummit.com/#organization" },
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

const formats = [
  { t: "Tech conferences", d: "Keynotes and demonstrations in AI, robotics and emerging technology." },
  { t: "Business summits", d: "Entrepreneurs, investors and industry leaders exchanging ideas." },
  { t: "Expos & pitches", d: "A stage for products, prototypes, research and creative practice." },
  { t: "Social & media", d: "Interviews, conversations and stories beyond the conference." },
];

function Index() {
  return (
    <div className="vx-home-experience">
      <VXScrollMotion withinPage />
      <VXCinematicHero />

      <section id="vx2027" className="vx-edition-paper" aria-labelledby="vx-edition-title">
        <div className="vx-wrap">
          <div className="vx-edition-intro">
            <div className="vx-edition-main">
              <p className="vx-editorial-kicker">Upcoming edition</p>
              <h2 id="vx-edition-title">{nextEdition.name}.<br/><span>The next stage.</span></h2>
              <p className="vx-edition-lede">From Manchester to the next chapter. Meet researchers, founders, engineers and creatives who are moving ideas forward.</p>
              <Button asChild size="lg" className="vx-red-button"><a href="#participate">Get involved</a></Button>
            </div>
            <figure className="vx-edition-image"><img src={presentedPhoto({id:"miracle-keynote-trust",url:editionPhoto.url})} alt="Audience attending the VX conference keynote in Manchester" width={1600} height={900} loading="lazy" decoding="async"/><figcaption>Manchester · 10 December 2026 · VX editorial backdrop</figcaption></figure>
          </div>
          <dl className="vx-edition-facts">
            <div><dt>Date</dt><dd>{nextEdition.date}</dd></div>
            <div><dt>Location</dt><dd>{nextEdition.location}<small>{nextEdition.consideration}.</small></dd></div>
            <div><dt>Registration</dt><dd>{nextEdition.registration}</dd></div>
          </dl>
          <div className="vx-format-editorial">
            {formats.map(({t,d})=><article key={t}><h3>{t}</h3><p>{d}</p></article>)}
          </div>
        </div>
      </section>

      <VXPillarJourney />
      <VXManchesterJourney />
      <VXDispatches />

      <section className="vx-founder-editorial" aria-labelledby="vx-global-title">
        <div className="vx-wrap vx-founder-grid">
          <div className="vx-founder-copy">
            <p className="vx-live-kicker">International vision</p>
            <h2 id="vx-global-title">Opportunity<br/>without borders.</h2>
            <p>VX connects local expertise with international audiences, bringing innovation closer to enterprise and meaningful collaboration.</p>
            <Link to="/about" className="vx-text-link">About VX International</Link>
          </div>
          <figure className="vx-founder-image"><img src={founderPortrait.url} alt="Miracle Agholor, Founder and Chair of VX International" width={1207} height={1303} loading="lazy" decoding="async"/><figcaption><strong>Miracle Agholor</strong><span>Founder &amp; Chair, VX International</span></figcaption></figure>
        </div>
      </section>
      <section className="vx-global-destinations vx-wrap" aria-label="VX destinations">
        <SectionHeading number="05" label="Our international journey" title={<>From Manchester to the world.</>} description="Explore where VX has convened and the destinations on our roadmap."/>
        <dl className="vx-destinations-editorial">
          {destinations.map(d=><div key={d.place}><dt>{d.place}<small>{d.country}</small></dt><dd>{d.status}</dd></div>)}
        </dl>
      </section>

      <VXParticipation />
    </div>
  );
}
