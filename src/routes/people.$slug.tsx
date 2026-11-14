import { createFileRoute, notFound } from "@tanstack/react-router";
import { getMember, memberSlug } from "@/lib/team";
import { MemberProfile } from "@/components/MemberProfile";
import { pageHead, organizationId, siteURL } from "@/lib/seo";

export const Route = createFileRoute("/people/$slug")({
 staticData: { sitemap: true },
 loader: ({ params }) => { const member = getMember(params.slug); if (!member) throw notFound(); return { member }; },
 head: ({ loaderData }) => {
  const member = loaderData?.member;
  if (!member) return { ...pageHead("Profile not found | VX", "This VX team profile does not exist.", "/team"), meta: [{ title: "Profile not found | VX" }, { name: "robots", content: "noindex" }] };
  const path = "/people/" + memberSlug(member);
  const description = `${member.name} is ${member.role} of VX International Tech Conferences and Business Summits (VX Summit), speaking at the VX International Tech Conference UK, Manchester, 10 December 2026.${member.note ? " " + member.note : ""}`;
  const person = { "@type": "Person", "@id": siteURL + path + "#person", name: member.name, url: siteURL + path, jobTitle: member.role, description: member.bio?.[0] ?? description, affiliation: { "@id": organizationId }, worksFor: { "@id": organizationId }, memberOf: { "@id": organizationId }, ...(member.photo ? { image: new URL(member.photo, siteURL).href } : {}), ...(member.links ? { subjectOf: member.links.map(link => ({ "@type": "WebPage", name: link.label, url: link.url })) } : {}) };
  return { ...pageHead(`${member.name} | ${member.role}, VX Tech Conferences & Business Summits`, description, path, "profile"), scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@graph": [{ "@type": "ProfilePage", "@id": siteURL + path, url: siteURL + path, name: member.name + " | VX", mainEntity: person }, { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "VX", item: siteURL + "/" }, { "@type": "ListItem", position: 2, name: "Team", item: siteURL + "/team" }, { "@type": "ListItem", position: 3, name: member.name, item: siteURL + path }] }] }) }] };
 },
 component: Profile,
});
function Profile() { const { member } = Route.useLoaderData(); return <MemberProfile member={member} />; }
