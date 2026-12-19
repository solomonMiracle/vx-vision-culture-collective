import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/SectionHeading";
import panelPhoto from "@/assets/photos/conference_audience.jpg.asset.json";
import { VXWatermark } from "@/components/SiteChrome";
import { AlliancePartnership } from "@/components/AlliancePartnership";

const panel = panelPhoto.url;

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "About VX | International Tech Conferences & Business Summits" },
      { name: "description", content: "About VX International Tech Conferences and Business Summits: a global platform uniting innovators, entrepreneurs, investors and creators from Africa, the UK and beyond." },
      { property: "og:title", content: "About VX | International Tech Conferences & Business Summits" },
      { property: "og:description", content: "VX brings together innovators, entrepreneurs, investors and creators from around the world." },
      { property: "og:url", content: "https://vxsummit.com/about" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://vxsummit.com/about" }],
  }),
  component: About,
});

const values = [
  "Innovation and creativity",
  "Bold thinking that challenges convention",
  "Collaboration and knowledge sharing",
  "Excellence and responsible leadership",
  "Inclusivity and global representation",
  "Practical solutions with measurable impact",
];

function About() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-border bg-ink">
        <VXWatermark className="absolute right-0 top-0 -z-10 h-[36rem] w-auto translate-x-1/3 opacity-10" />
        <div aria-hidden className="absolute -right-24 top-0 -z-10 h-[36rem] w-48 rotate-[30deg] border-x border-primary/30 bg-primary/5" />
        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
        <p className="eyebrow mb-5 text-primary">Our vision</p>
        <h1 className="font-display-hero max-w-5xl text-5xl sm:text-7xl">
          A global institution for <span className="serif-accent text-primary">bold ideas.</span>
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">
          VX stands for <span className="meaning-word text-foreground">Vision</span>,{" "}
          <span className="meaning-word text-accent">Experience</span>,{" "}
          <span className="meaning-word text-foreground">Expectation</span> and{" "}
          <span className="meaning-word text-primary">Expression</span>.
        </p>
        <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
          Our vision is a globally recognised platform where research, enterprise and creative practice meet.
          We connect communities across Africa, the United Kingdom and beyond.
        </p>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-6 py-12">
        <img src={panel} alt="Conference audience in a professional event setting" className="aspect-[16/9] w-full rounded-sm object-cover" />
      </div>
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <SectionHeading number="01" label="Our principles" title={<>What we <span className="text-accent">stand for.</span></>} />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <li key={v} className="editorial-card min-h-40 p-7">
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                <p className="mt-8 text-lg font-semibold">{v}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeading number="02" label="Our impact" title={<>Ideas into <span className="text-accent">opportunity.</span></>} />
        <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
          Through demonstrations, knowledge exchange and partnerships, our events help turn emerging ideas into
          practical solutions across technology, business, innovation, art and culture, and fashion.
        </p>
      </section>
      <AlliancePartnership />
    </>
  );
}
