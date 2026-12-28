import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { getVXReflection, vxReflections } from "@/lib/vx-reflections";
import { organizationId, pageHead, siteURL } from "@/lib/seo";
import { VXScrollMotion } from "@/components/VXScrollMotion";

export const Route = createFileRoute("/insights_/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const reflection = getVXReflection(params.slug);
    if (!reflection) throw notFound();
    return { reflection };
  },
  head: ({ loaderData }) => {
    const story = loaderData?.reflection;
    if (!story) return { meta: [{ title: "Reflection not found | VX" }, { name: "robots", content: "noindex" }] };
    const path = "/insights/" + story.slug;
    return {
      ...pageHead(story.title + " | VX Summit", story.description, path, "article", story.photo.url, story.photo.caption),
      scripts: [{ type: "application/ld+json", children: JSON.stringify({
        "@context": "https://schema.org", "@graph": [
          { "@type": "Article", headline: story.title, description: story.description, url: siteURL + path, mainEntityOfPage: siteURL + path, image: new URL(story.photo.url, siteURL).href, author: { "@type": "Organization", "@id": organizationId, name: "VX International" }, publisher: { "@id": organizationId }, articleSection: story.category, inLanguage: "en-GB" },
          { "@type": "BreadcrumbList", itemListElement: [
            { "@type": "ListItem", position: 1, name: "VX", item: siteURL + "/" },
            { "@type": "ListItem", position: 2, name: "Insights", item: siteURL + "/insights" },
            { "@type": "ListItem", position: 3, name: story.title, item: siteURL + path },
          ] },
        ],
      }) }],
    };
  },
  errorComponent: () => <div className="vx-wrap py-24"><h1 className="font-display-x text-4xl">This reflection could not be loaded.</h1><Link to="/insights" className="mt-6 inline-flex text-accent">Return to Insights</Link></div>,
  notFoundComponent: () => <div className="vx-wrap py-24"><h1 className="font-display-x text-4xl">Reflection not found.</h1><Link to="/insights" className="mt-6 inline-flex text-accent">Return to Insights</Link></div>,
  component: ReflectionPage,
});

function ReflectionPage() {
  const { reflection: story } = Route.useLoaderData();
  return <div className="vx-editorial-route">
    <VXScrollMotion withinPage />
    <article className="vx-paper-scene">
      <div className="vx-wrap">
        <Link to="/insights" className="vx-editorial-link mb-10">All Insights <ArrowRight size={18} /></Link>
        <header className="max-w-4xl">
          <p className="vx-editorial-kicker">VX reflection · {story.category}</p>
          <h1 className="font-display-x text-4xl leading-tight sm:text-6xl">{story.title}</h1>
          <p className="mt-6 text-lg">{story.description}</p>
          <p className="mt-5 text-sm">VX editorial · Reflecting on Manchester, 10 December 2026</p>
        </header>
        <figure className="my-10 max-w-5xl">
          <img src={story.photo.url} alt={story.photo.caption} width={1200} height={630} fetchPriority="high" className="aspect-[1200/630] w-full object-cover" />
          <figcaption className="mt-3 text-sm">{story.photo.caption} Original event photograph.</figcaption>
        </figure>
        <div className="max-w-3xl space-y-9">
          <p className="text-sm">An original VX editorial reflection based on the published conference record, not a speech transcript.</p>
          {story.sections.map(section => <section key={section.heading}><h2 className="font-display-x text-2xl sm:text-3xl">{section.heading}</h2><p className="mt-4 text-lg leading-relaxed">{section.text}</p></section>)}
          <div className="flex flex-wrap gap-6 pt-5">
            <Link to="/people/$slug" params={{ slug: story.profileSlug }} className="vx-editorial-link">About {story.contributor} <ArrowRight size={18} /></Link>
            <Link to="/highlights" className="vx-editorial-link">Conference photographs <ArrowRight size={18} /></Link>
            <Link to="/partners" className="vx-editorial-link">Partner with VX <ArrowRight size={18} /></Link>
          </div>
        </div>
      </div>
    </article>
    <section className="vx-ink-scene"><div className="vx-wrap"><h2 className="font-display-x text-3xl">Continue exploring</h2><div className="mt-6 grid gap-5 md:grid-cols-2">{vxReflections.filter(item => item.slug !== story.slug).map(item => <Link key={item.slug} to="/insights/$slug" params={{ slug: item.slug }} className="editorial-card p-6"><p className="text-sm text-accent">{item.category}</p><h3 className="mt-3 font-display-x text-2xl">{item.title}</h3><span className="mt-5 inline-flex items-center gap-2 text-sm">Read reflection <ArrowRight size={16} /></span></Link>)}</div></div></section>
  </div>;
}