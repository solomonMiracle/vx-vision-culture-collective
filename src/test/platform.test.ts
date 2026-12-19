import { describe, expect, it } from "vitest";
import { destinations, dispatches } from "@/lib/platform";
import { parseHeadlines } from "@/lib/insights";

describe("VX platform positioning", () => {
  it("presents only Manchester as an event that has taken place", () => {
    expect(destinations.filter((d) => d.status.startsWith("Held")).map((d) => d.place)).toEqual(["Manchester"]);
    expect(destinations.map((d) => d.place)).toEqual(expect.arrayContaining(["Birmingham", "Nigeria", "China", "Japan"]));
  });
  it("keeps the supplied contributors and includes the founder keynote and book launch", () => {
    expect(dispatches.map((d) => d.name)).toEqual(["Paul Sheedy", "Deyrick Allen", "Dr. Shaheen Khatoon", "Dr. Moses Bankole", "Miracle Agholor", "Oluchi Imoh"]);
    expect(dispatches.map((d) => d.tag)).toEqual(["Expert panel", "Keynote on AI", "Guest keynote", "VX podcast", "Founder keynote", "Book launch"]);
  });
});

describe("Insights headlines", () => {
  const item = (title: string, link: string) => `<item><title><![CDATA[${title}]]></title><link>${link}</link><pubDate>Sat, 19 Dec 2026 01:07:40 GMT</pubDate><description>Body text</description></item>`;
  it("keeps the top five with title, secure link and date only", () => {
    const xml = `<rss><channel><title>Feed</title>${Array.from({ length: 8 }, (_, i) => item(`Story ${i + 1} &amp; more`, `https://example.com/${i + 1}`)).join("")}</channel></rss>`;
    const headlines = parseHeadlines(xml);
    expect(headlines).toHaveLength(5);
    expect(headlines[0]).toEqual({ title: "Story 1 & more", link: "https://example.com/1", published: "19 Dec 2026" });
  });
  it("drops entries without a secure publisher link", () => {
    const xml = `<rss><channel>${item("Unsafe", "javascript:alert(1)")}${item("Plain", "http://example.com/a")}${item("Safe", "https://example.com/b")}</channel></rss>`;
    expect(parseHeadlines(xml).map((h) => h.title)).toEqual(["Safe"]);
  });
});
