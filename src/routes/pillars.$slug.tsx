import { createFileRoute, notFound } from "@tanstack/react-router";
import { VXPillarEditorial } from "@/components/VXPillarEditorial";
import { getPillar } from "@/lib/pillars";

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
  return <VXPillarEditorial key={pillar.slug} pillar={pillar} />;
}
