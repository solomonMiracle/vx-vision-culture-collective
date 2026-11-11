import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getPillar, pillars } from "@/lib/pillars";

export const Route = createFileRoute("/pillars/$slug")({
  loader: ({ params }) => {
    const pillar = getPillar(params.slug);
    if (!pillar) throw notFound();
    return { pillar };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.pillar;
    const title = p ? `${p.name} — VX` : "Pillar not found — VX";
    const desc = p ? p.description : "This VX pillar does not exist.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(p ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: PillarPage,
});

function PillarPage() {
  const { pillar } = Route.useLoaderData();
  const others = pillars.filter((p) => p.slug !== pillar.slug);
  return (
    <>
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-7xl px-5 py-24">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-primary">VX Pillar</p>
          <h1 className="font-display-x text-6xl sm:text-8xl">{pillar.name}</h1>
          <p className="mt-4 font-display text-2xl font-extrabold text-gradient-vx">{pillar.tagline}</p>
          <p className="mt-6 max-w-2xl text-lg text-ink-foreground/80">{pillar.description}</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-16">
        <h2 className="font-display-x text-3xl">Focus areas</h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {pillar.topics.map((t) => (
            <li key={t} className="rounded-sm border border-border px-4 py-2 font-semibold">{t}</li>
          ))}
        </ul>
        <p className="mt-12 text-muted-foreground">Talks, speakers and events for this pillar are coming soon.</p>
      </section>
      <section className="border-t border-border">
        <div className="mx-auto grid max-w-7xl gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {others.map((p) => (
            <Link key={p.slug} to="/pillars/$slug" params={{ slug: p.slug }} className="bg-background p-6 hover:text-primary">
              <p className="font-display-x text-2xl">{p.name} →</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
