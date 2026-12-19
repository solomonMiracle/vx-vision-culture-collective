// Publisher feeds shown on the Insights page, one per VX pillar.
export const insightFeeds = [
  { slug: "tech", pillar: "Tech", source: "BBC News Technology", feed: "https://feeds.bbci.co.uk/news/technology/rss.xml" },
  { slug: "business", pillar: "Business", source: "BBC News Business", feed: "https://feeds.bbci.co.uk/news/business/rss.xml" },
  { slug: "innovation", pillar: "Innovation", source: "MIT Technology Review", feed: "https://www.technologyreview.com/feed/" },
  { slug: "art-culture", pillar: "Art & Culture", source: "BBC News Entertainment & Arts", feed: "https://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml" },
  { slug: "fashion", pillar: "Fashion", source: "The Guardian Fashion", feed: "https://www.theguardian.com/fashion/rss" },
] as const;

export const HEADLINES_PER_PILLAR = 5;

export type Headline = { title: string; link: string; published: string };
export type InsightTopic = { slug: string; pillar: string; source: string; items: Headline[] };

const entities: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

function clean(raw: string) {
  return raw
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec: string) => String.fromCodePoint(Number(dec)))
    .replace(/&([a-z]+);/gi, (match, name: string) => entities[name.toLowerCase()] ?? match)
    .replace(/\s+/g, " ")
    .trim();
}

function field(item: string, tag: string) {
  const match = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, "i").exec(item);
  return match?.[1] ? clean(match[1]) : "";
}

/** Reads the newest headlines from an RSS document: title, secure link and a UTC date only. */
export function parseHeadlines(xml: string, limit = HEADLINES_PER_PILLAR): Headline[] {
  const headlines: Headline[] = [];
  for (const match of xml.matchAll(/<item[\s>][\s\S]*?<\/item>/gi)) {
    if (headlines.length >= limit) break;
    const title = field(match[0], "title");
    const link = field(match[0], "link");
    if (!title || !/^https:\/\/[^\s"<>]+$/.test(link)) continue;
    const date = new Date(field(match[0], "pubDate"));
    const published = Number.isNaN(date.getTime())
      ? ""
      : date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
    headlines.push({ title, link, published });
  }
  return headlines;
}
