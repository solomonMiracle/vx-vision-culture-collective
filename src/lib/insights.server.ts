import { insightFeeds, parseHeadlines, type InsightTopic } from "@/lib/insights";

/** Fetches every publisher feed in parallel; a feed that fails yields an empty list. */
export async function fetchInsightTopics(): Promise<InsightTopic[]> {
  return Promise.all(
    insightFeeds.map(async ({ slug, pillar, source, feed }) => {
      try {
        const response = await fetch(feed, {
          headers: { accept: "application/rss+xml, application/xml, text/xml" },
          signal: AbortSignal.timeout(5000),
        });
        if (!response.ok) throw new Error(`Feed responded ${response.status}`);
        return { slug, pillar, source, items: parseHeadlines(await response.text()) };
      } catch (error) {
        console.error("Insights feed unavailable", { source, error: String(error) });
        return { slug, pillar, source, items: [] };
      }
    }),
  );
}
