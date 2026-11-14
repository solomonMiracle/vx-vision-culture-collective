import { describe, expect, it } from "vitest";
import { getMember, members, memberSlug } from "@/lib/team";
import { sitemapXML } from "@/lib/sitemap";

describe("Public team search discovery", () => {
  it("resolves Miracle Agholor as VX Chair", () => {
    expect(getMember("miracle-agholor")?.role).toBe("Chair");
    expect(getMember("miracle-agholor")?.name).toBe("Miracle Agholor");
  });
  it("gives every real team member a unique public destination", () => {
    const slugs = members.map(memberSlug);
    expect(slugs.length).toBe(11);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs).not.toContain("member-name");
    expect(slugs).not.toContain("");
  });
  it("lists profiles on the public domain without artificial change dates", () => {
    const xml = sitemapXML("https://vxsummit.com", members.map(member => ({ path: "/people/" + memberSlug(member) })));
    expect(xml).toContain("https://vxsummit.com/people/miracle-agholor");
    expect(xml).not.toContain("lastmod");
    expect(xml).not.toContain("lovable.app");
  });
});