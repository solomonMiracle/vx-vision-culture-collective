import { describe, expect, it } from "vitest";
import { getMember, groups, members, memberSlug } from "@/lib/team";
import { sitemapXML } from "@/lib/sitemap";
import { pillars } from "@/lib/pillars";

describe("Public team search discovery", () => {
  it("resolves Miracle Agholor as VX Chair", () => {
    expect(getMember("miracle-agholor")?.role).toBe("Chair");
    expect(getMember("miracle-agholor")?.name).toBe("Miracle Agholor");
  });
  it("gives every real team member a unique public destination", () => {
    const slugs = members.map(memberSlug);
    expect(slugs.length).toBe(12);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs).not.toContain("member-name");
    expect(slugs).not.toContain("");
  });
  it("appoints Mina Obeten to lead legal and stakeholder engagement", () => {
    expect(getMember("mina-obeten")?.role).toBe("Head of Legal & Stakeholder Engagement");
  });
  it("appoints Chidiogo as Head of Media and Publicity", () => {
    expect(getMember("chidiogo-maureen-maduka")?.role).toBe("Head of Media and Publicity");
  });
  it("appoints Darlyn to lead global relations and diaspora engagement", () => {
    expect(getMember("darlyn-okojie")?.role).toBe("Head of Global Relations & Diaspora Engagement");
  });
  it("removes all unfilled seats from public team groups", () => {
    expect(groups.flatMap(group => group.members).filter(member => !member.name || member.name === "Member Name")).toEqual([]);
  });
  it("lists profiles on the public domain without artificial change dates", () => {
    const xml = sitemapXML("https://vxsummit.com", members.map(member => ({ path: "/people/" + memberSlug(member) })));
    expect(xml).toContain("https://vxsummit.com/people/miracle-agholor");
    expect(xml).not.toContain("lastmod");
    expect(xml).not.toContain("lovable.app");
  });
  it("gives every pillar a distinct descriptive search title", () => {
    const titles = pillars.map(pillar => pillar.searchTitle);
    expect(new Set(titles).size).toBe(5);
    for (const pillar of pillars) expect(pillar.searchTitle.length).toBeGreaterThan(pillar.name.length + 10);
  });
});
