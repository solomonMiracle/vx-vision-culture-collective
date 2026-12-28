import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { isSitemapRouteIncluded, sitemapPathForLocation, sitemapStaticPaths, sitemapXML, type SitemapEntry } from "@/lib/sitemap";

// TODO: If empty, configure the public site origin before publishing.
const BASE_URL = "https://vxsummit.com";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        if (!BASE_URL) {
          return new Response("Sitemap domain not configured", {
            status: 503,
            headers: { "Cache-Control": "no-store" },
          });
        }
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => ({ path }));
        const { pillars } = await import("@/lib/pillars");
        const { members, memberSlug } = await import("@/lib/team");
        const { vxReflections } = await import("@/lib/vx-reflections");
        for (const [routeId, routePath, slugs] of [
          ["/pillars/$slug", "/pillars/$slug", pillars.map(pillar => pillar.slug)],
          ["/people/$slug", "/people/$slug", members.map(memberSlug)],
          ["/insights_/$slug", "/insights/$slug", vxReflections.map(story => story.slug)],
        ] as const) {
          if (!isSitemapRouteIncluded(router.routesById[routeId])) continue;
          for (const slug of slugs) {
            const location = router.buildLocation({ to: routePath, params: { slug }, search: () => ({}), hash: "" });
            const path = sitemapPathForLocation(router, location, routeId);
            if (path) entries.push({ path });
          }
        }
        if (entries.length === 0) {
          return new Response(
            'No pages are included in this sitemap. Check route decisions and ancestor exclusions. Setting "exclude-subtree" on the root excludes the entire site.',
            { status: 404, headers: { "Cache-Control": "no-store" } },
          );
        }
        return new Response(sitemapXML(BASE_URL, entries), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
