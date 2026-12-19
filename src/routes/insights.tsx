import { createFileRoute, Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Mic } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { DispatchCard } from "@/components/DispatchCard";
import { Button } from "@/components/ui/button";
import { getInsightTopics } from "@/lib/insights.functions";
import { HEADLINES_PER_PILLAR } from "@/lib/insights";
import { dispatches, vxPodcast, academicCollaboration } from "@/lib/platform";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/insights")({
  staticData: { sitemap: true },
  loader: () => getInsightTopics(),
  head: () =>
    pageHead(
      "Insights: Technology, Business, Innovation, Culture & Fashion News | VX Summit",
      "The latest headlines across technology, business, innovation, art and culture, and fashion, alongside VX dispatches and news of the forthcoming VX podcast.",
      "/insights",
    ),
  errorComponent: InsightsError,
  notFoundComponent: () => (
    <div className="mx-auto max-w-7xl px-6 py-24">
      <h1 className="font-display-x text-3xl">Insights could not be found.</h1>
      <Link to="/" className="mt-6 inline-flex items-center gap-2 text-accent">Return home <ArrowRight className="h-4 w-4" /></Link>
    </div>
  ),
  component: InsightsPage,
});

function InsightsError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="mx-auto max-w-7xl px-6 py-24">
      <h1 className="font-display-x text-3xl">The headlines could not be loaded.</h1>
      <p className="mt-3 text-muted-foreground">Please try again in a moment.</p>
      <Button className="mt-6 rounded-sm" onClick={() => { void router.invalidate(); reset(); }}>Try again</Button>
    </div>
  );
}

function InsightsPage() {
  const { topics } = Route.useLoaderData();
  const podcastGuest = dispatches.find((dispatch) => dispatch.id === "moses-bankole");
  return (
    <>
      <section className="border-b border-border bg-ink">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
          <p className="eyebrow text-accent">VX Insights</p>
          <h1 className="mt-6 max-w-4xl font-display-hero text-5xl sm:text-7xl">What is moving.<br /><span className="text-accent">What it means.</span></h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80">The stories shaping our five pillars, refreshed throughout the day, with dispatches from the VX stage.</p>
          <nav aria-label="Insights sections" className="mt-8 flex flex-wrap gap-5 text-sm font-medium">
            <a href="#headlines" className="text-accent underline underline-offset-4">Top five by pillar</a>
            <a href="#dispatches" className="text-accent underline underline-offset-4">VX dispatches</a>
            <a href="#podcast" className="text-accent underline underline-offset-4">VX podcast</a>
          </nav>
        </div>
      </section>

      <section id="headlines" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 md:py-24">
        <SectionHeading number="01" label="Top five by pillar" title={<>Today across <span className="text-accent">our pillars.</span></>} description="Headlines link to the original publishers and update automatically. They are not written or endorsed by VX." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic, index) => (
            <section key={topic.slug} aria-labelledby={`topic-${topic.slug}`} className={`editorial-card p-6 ${index === 0 ? "lg:col-span-2" : ""}`}>
              <div className="flex items-baseline justify-between gap-4 border-b border-border pb-4">
                <h2 id={`topic-${topic.slug}`} className="font-display-x text-2xl">{topic.pillar}</h2>
                <span className="font-mono text-[0.65rem] uppercase tracking-wider text-accent">Top {HEADLINES_PER_PILLAR}</span>
              </div>
              {topic.items.length > 0 ? (
                <ol className="divide-y divide-border">
                  {topic.items.map((item, position) => (
                    <li key={item.link}>
                      <a href={item.link} target="_blank" rel="noopener noreferrer" className="group grid grid-cols-[1.75rem_minmax(0,1fr)_auto] gap-3 py-4 transition-colors hover:text-accent">
                        <span className="font-mono text-xs text-primary">{String(position + 1).padStart(2, "0")}</span>
                        <span className="min-w-0"><span className="block leading-snug">{item.title}</span>{item.published && <span className="mt-1 block text-xs text-muted-foreground">{item.published}</span>}</span>
                        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground group-hover:text-accent" aria-hidden />
                      </a>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="py-6 text-sm text-muted-foreground">Headlines are unavailable right now. Please check back shortly.</p>
              )}
              <p className="border-t border-border pt-4 text-xs text-muted-foreground">Source: {topic.source}</p>
            </section>
          ))}
        </div>
      </section>

      <section id="dispatches" className="scroll-mt-24 border-y border-border bg-ink py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading number="02" label="VX dispatches" title={<>From the <span className="text-accent">VX stage.</span></>} description="Contributions to the VX International Tech Conference UK, and what follows." />
          <div className="grid gap-5 md:grid-cols-2">
            {dispatches.map((dispatch, index) => <DispatchCard key={dispatch.id} dispatch={dispatch} issue={index + 1} />)}
          </div>
        </div>
      </section>

      <section id="podcast" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 md:py-24">
        <SectionHeading number="03" label="VX podcast" title={<>Conversations, <span className="text-accent">coming soon.</span></>} />
        <div className="editorial-card grid items-center gap-6 p-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:p-8">
          <span className="flex h-14 w-14 items-center justify-center bg-primary text-primary-foreground"><Mic className="h-6 w-6" aria-hidden /></span>
          <div>
            <p className="text-lg leading-relaxed">{vxPodcast.description}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{vxPodcast.release}{podcastGuest && <> {podcastGuest.name}, an {podcastGuest.role}, will be among the first guests.</>}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{academicCollaboration.publication}</p>
            <Link to="/partners" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent">Propose a guest or topic <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
