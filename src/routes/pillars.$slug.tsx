import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SectionHeading } from "@/components/SectionHeading";
import { ArrowUpRight } from "lucide-react";
import { getPillar, pillars } from "@/lib/pillars";

export const Route = createFileRoute("/pillars/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const pillar = getPillar(params.slug);
    if (!pillar) throw notFound();
    return { pillar };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.pillar;
    const title = p ? `${p.name} | VX` : "Pillar not found | VX";
    const desc = p ? p.description : "This VX pillar does not exist.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        ...(p ? [{ property: "og:url", content: `https://vxsummit.com/pillars/${p.slug}` }] : []),
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(p ? [] : [{ name: "robots", content: "noindex" }]),
      ],
      links: p ? [{ rel: "canonical", href: `https://vxsummit.com/pillars/${p.slug}` }] : [],
    };
  },
  component: PillarPage,
});

function PillarPage() {
  const { pillar } = Route.useLoaderData();
  const others = pillars.filter((p) => p.slug !== pillar.slug);
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
        <img src={pillar.image} alt={pillar.name} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
        <div className="mx-auto max-w-7xl px-6 pb-20 pt-40">
          <p className="eyebrow mb-5 text-ink-foreground/70">VX Pillar</p>
          <h1 className="font-display-hero text-6xl sm:text-8xl">{pillar.name}</h1>
          <p className="serif-accent mt-4 text-3xl">{pillar.tagline}</p>
          <p className="mt-6 max-w-2xl text-lg text-ink-foreground/80">{pillar.description}</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-16">
        <SectionHeading number="01" label="Programme" title="Focus areas" />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {pillar.topics.map((t, i) => (
            <li key={t} className="editorial-card flex items-center gap-5 p-6 font-medium"><span className="font-mono text-xs text-accent">0{i + 1}</span>{t}</li>
          ))}
        </ul>
        <p className="mt-12 text-muted-foreground">Sessions, speakers and dates for this track will be announced for our upcoming tech summits.</p>
      </section>
      <section className="border-t border-border">
        <div className="mx-auto grid max-w-7xl gap-4 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((p) => (
            <Link key={p.slug} to="/pillars/$slug" params={{ slug: p.slug }} className="editorial-card p-5">
              <img src={p.image} alt="" loading="lazy" className="mb-4 aspect-[16/10] w-full rounded-sm object-cover" />
              <p className="flex items-center justify-between text-xl font-semibold">{p.name}<ArrowUpRight className="h-4 w-4 text-accent" /></p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
