import { describe, expect, it } from "vitest";
import { destinations, dispatches, alliancePartner, assetCouncilPartner, academicCollaboration, vxPodcast, nextEdition, technologyPartners, culturalPartner } from "@/lib/platform";
import { conferenceSources } from "@/lib/conference-content";
import { parseHeadlines } from "@/lib/insights";

describe("VX platform positioning", () => {
  it("grounds the assistant in the same approved alliance and planned collaboration as the website", () => {
    const sources = conferenceSources();
    expect(sources.partnerships.alliance).toEqual(alliancePartner);
    expect(sources.partnerships.alliance.url).toBe("https://vizionalliance.org/");
    expect(sources.partnerships.academicCollaboration.status).toBe("In planning");
    expect(academicCollaboration.symposium).toContain("will be announced once agreed");
    expect(sources.insights.podcast).toEqual(vxPodcast);
    expect(nextEdition.date).toBe("To be announced");
    expect(nextEdition.location).toBe("To be announced");
  });
  it("keeps the Alliance research and innovation role consistent in assistant facts", () => {
    expect(alliancePartner.designation).toBe("Founding research and innovation partner");
    expect(conferenceSources().partnerships.alliance.designation).toBe(alliancePartner.designation);
  });
  it("includes both confirmed technology partners in assistant facts", () => {
    expect(technologyPartners.map((partner) => partner.name)).toEqual(["Twin Insights", "Sustainable Smart Technologies"]);
    expect(conferenceSources().partnerships.technologyPartners).toEqual(technologyPartners);
  });
  it("keeps the separate ASSET Council distinct from the Alliance Academic Council", () => {
    const sources = conferenceSources();
    expect(sources.partnerships.assetCouncil).toEqual(assetCouncilPartner);
    expect(assetCouncilPartner.url).toBe("https://assetgrp.org/");
    expect(alliancePartner.council.url).toBe("https://vizionalliance.org/governance");
    expect(assetCouncilPartner.distinction).toContain("separate from ASSET VIZION ALLIANCE");
  });
  it("includes Mimike as the confirmed cultural and ambience partner in assistant facts", () => {
    expect(culturalPartner.name).toBe("Mimike Art & Interiors");
    expect(culturalPartner.designation).toBe("Cultural & Ambience Partner");
    expect(culturalPartner.url).toBe("https://mimikeart.com/");
    expect(conferenceSources().partnerships.culturalPartner).toEqual(culturalPartner);
  });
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
