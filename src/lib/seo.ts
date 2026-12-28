import conferencePreview from "@/assets/search/vx-manchester-share.jpg.asset.json";

export const siteURL = "https://vxsummit.com";
export const organizationId = siteURL + "/#organization";
export function shareImageMeta(image = conferencePreview.url, alt = "Miracle Agholor delivering his keynote at VX Manchester 2026") {
 const url = new URL(image, siteURL).href;
 return [{ property: "og:image", content: url }, { property: "og:image:alt", content: alt }, { name: "twitter:image", content: url }, { name: "twitter:image:alt", content: alt }, ...(image === conferencePreview.url ? [{ property: "og:image:width", content: "1200" }, { property: "og:image:height", content: "630" }, { property: "og:image:type", content: "image/jpeg" }] : [])];
}
export function pageHead(title: string, description: string, path: string, type = "website", image?: string, imageAlt?: string) {
 const url = siteURL + path;
 return {
  meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: type }, { property: "og:url", content: url }, { name: "twitter:card", content: "summary_large_image" }, { name: "twitter:title", content: title }, { name: "twitter:description", content: description }, ...shareImageMeta(image, imageAlt)],
  links: [{ rel: "canonical", href: url }],
 };
}
