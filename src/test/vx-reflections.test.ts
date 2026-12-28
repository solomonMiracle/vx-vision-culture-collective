import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { vxReflections, getVXReflection } from "@/lib/vx-reflections";
import { routeTree } from "@/routeTree.gen";
import { sitemapPathForLocation } from "@/lib/sitemap";
import { pageHead, shareImageMeta } from "@/lib/seo";
import preview from "@/assets/search/vx-manchester-share.jpg.asset.json";

describe("VX reflections discovery", () => {
  it("keeps each approved reflection at a distinct public article destination", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(new Set(vxReflections.map(story => story.slug)).size).toBe(3);
    for (const story of vxReflections) {
      const location = router.buildLocation({ to: "/insights/$slug", params: { slug: story.slug } });
      expect(router.matchRoutes(location.pathname).at(-1)?.routeId).toBe("/insights_/$slug");
      expect(sitemapPathForLocation(router, location, "/insights_/$slug")).toBe("/insights/" + story.slug);
    }
  });
  it("uses the confirmed Manchester keynote photograph rather than the founder’s different keynote", () => {
    expect(getVXReflection("miracle-agholor-trust-and-innovation")?.photo.id).toBe("miracle-keynote-trust");
  });
  it("does not substitute an article for an unknown slug", () => {
    expect(getVXReflection("not-a-vx-story")).toBeUndefined();
  });
  it("provides a lightweight absolute conference preview and allows article specific photos", () => {
    expect(preview.size).toBeLessThan(150_000);
    expect(shareImageMeta()).toContainEqual({ property: "og:image", content: "https://vxsummit.com" + preview.url });
    const head = pageHead("VX reflection", "Description", "/insights/example", "article", "/original-photo.webp", "Original event photo");
    expect(head.meta).toContainEqual({ property: "og:image", content: "https://vxsummit.com/original-photo.webp" });
    expect(head.links).toEqual([{ rel: "canonical", href: "https://vxsummit.com/insights/example" }]);
  });
});