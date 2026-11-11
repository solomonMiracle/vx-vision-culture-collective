import { createFileRoute } from "@tanstack/react-router";
import panel from "@/assets/events/networking.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About VX | Our Vision & Mission" },
      { name: "description", content: "VX brings together innovators, entrepreneurs, investors and creators from around the world to turn ideas into impact." },
      { property: "og:title", content: "About VX | Our Vision & Mission" },
      { property: "og:description", content: "VX brings together innovators, entrepreneurs, investors and creators from around the world." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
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
      <section className="mx-auto max-w-7xl px-6 py-24">
        <p className="eyebrow mb-5 text-primary">Our vision</p>
        <h1 className="font-display-x max-w-5xl text-5xl sm:text-7xl">
          A global institution for <span className="serif-accent text-primary">bold ideas.</span>
        </h1>
        <p className="mt-6 text-lg font-medium text-foreground">
          VX stands for Vision, Experience, Expectation and Expression.
        </p>
        <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
          VX brings together innovators, entrepreneurs, researchers, technology leaders, investors, businesses and
          policymakers from every part of the world. Our outreach is global, connecting communities across Africa,
          the United Kingdom and beyond through one shared stage.
        </p>
        <img src={panel} alt="VX community discussion" className="mt-14 aspect-[16/9] w-full rounded-sm object-cover" />
      </section>
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="font-display-x text-4xl">What we stand for</h2>
          <ol className="mt-10 grid gap-px bg-ink-foreground/15 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <li key={v} className="bg-ink p-6">
                <span className="font-display-x text-3xl text-primary">0{i + 1}</span>
                <p className="mt-3 font-semibold">{v}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="font-display-x text-4xl">The impact</h2>
        <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
          Our events provide a place to showcase emerging technology, exchange knowledge, build partnerships and
          explore opportunities. We connect people and organisations working on practical solutions across our five pillars.
        </p>
      </section>
    </>
  );
}
