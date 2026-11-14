export const siteURL = "https://vxsummit.com";
export const organizationId = siteURL + "/#organization";
export function pageHead(title: string, description: string, path: string, type = "website") {
 const url = siteURL + path;
 return {
  meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: type }, { property: "og:url", content: url }, { name: "twitter:card", content: "summary_large_image" }, { name: "twitter:title", content: title }, { name: "twitter:description", content: description }],
  links: [{ rel: "canonical", href: url }],
 };
}
