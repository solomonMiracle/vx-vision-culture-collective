import { VXInteriorHero } from "@/components/VXInteriorHero";
import vxLogo from "@/assets/vx-logo.png.asset.json";
import { SectionHeading } from "@/components/SectionHeading";
import { createFileRoute, Link } from "@tanstack/react-router";
import { groups, members, memberSlug } from "@/lib/team";
import { pageHead, organizationId, siteURL } from "@/lib/seo";

export const Route = createFileRoute("/team")({
 staticData: { sitemap: true },
 head: () => ({ ...pageHead("VX Team | Miracle Agholor, Michael Ejim & Leadership", "Meet Miracle Agholor, VX Chair, Michael Ejim, Vice Chair, and the team behind VX tech conferences and business summits.", "/team"),
 scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: "VX Team", url: siteURL + "/team", about: { "@id": organizationId }, mainEntity: { "@type": "ItemList", itemListElement: members.map((member, index) => ({ "@type": "ListItem", position: index + 1, name: member.name, url: siteURL + "/people/" + memberSlug(member) })) } }) }],
 }),
 component: Team,
});

const initials = (role: string) => role.split(/\s+/).filter((w) => /^[A-Z]/.test(w)).slice(0, 2).map((w) => w[0]).join("");

/* Each team carries its own colour: names, profile links, initials and hover borders. */
const teamAccent: Record<string, { text: string; hoverBorder: string }> = {
  Leadership: { text: "text-team-leadership", hoverBorder: "hover:[&_.editorial-card]:border-team-leadership" },
  "Publicity Team": { text: "text-team-publicity", hoverBorder: "hover:[&_.editorial-card]:border-team-publicity" },
  "Tech Team": { text: "text-team-tech", hoverBorder: "hover:[&_.editorial-card]:border-team-tech" },
  "Events & Partnerships": { text: "text-team-events", hoverBorder: "hover:[&_.editorial-card]:border-team-events" },
  "Global Relations & Diaspora": { text: "text-team-global", hoverBorder: "hover:[&_.editorial-card]:border-team-global" },
};

function Team() {

  return (
    <>
<VXInteriorHero image="/vx-editions/414491.webp" credit="ASSET recognition · VX editorial backdrop" variant="vx-team-cinema">
        <p className="eyebrow mb-4 text-primary animate-rise">The people behind VX</p>
        <h1 className="animate-rise font-display-hero max-w-4xl text-5xl md:text-7xl">Meet the <span className="serif-accent text-accent">team.</span></h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">From leadership and global relations to publicity, tech and events, these are the people who make every VX summit happen.</p>
      </VXInteriorHero>
      <section className="vx-ink-scene"><div className="vx-wrap vx-intro-split"><div><p className="vx-editorial-kicker">Leadership and community</p><h2>People make<br/>the difference.</h2><p className="mt-5 text-lg">Explore the VX teams and individual profiles.</p></div><div><nav className="vx-team-directory" aria-label="Team departments">{groups.map((g,i)=><a href={`#team-${i}`} key={g.title}>{g.title}<span aria-hidden>↗</span></a>)}</nav></div></div></section>
      {groups.map((g, groupIndex) => {
        const accent = teamAccent[g.title] ?? { text: "text-accent", hoverBorder: "hover:[&_.editorial-card]:border-accent" };
        return (
        <section key={g.title} id={`team-${groupIndex}`} className="mx-auto max-w-7xl px-6 py-12">
          <SectionHeading number={`0${groupIndex + 1}`} label="VX team" title={g.title} numberClass={accent.text} />
          <div className={g.title === "Leadership" ? "vx-team-grid vx-team-leadership" : "vx-team-grid"}>
            {g.members.map((m) => {
              const isLeadership = g.title === "Leadership";
              const card = (
                <article className="vx-team-person flex h-full flex-col overflow-hidden">
                  {m.photo ? (
                    <div className="portrait-frame relative aspect-[4/5] w-full overflow-hidden">
                      <img
                        src={m.photo}
                        alt={m.name ?? m.role}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                      {isLeadership && (
                        <span className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-team-leadership/50 bg-background/75 backdrop-blur-sm">
                          <img src={vxLogo.url} alt="" aria-hidden className="h-5 w-auto" />
                        </span>
                      )}
                      
                    </div>
                  ) : (
                    <div className={`flex h-28 w-full items-center justify-between border-b border-border px-6 pb-6 pt-6 text-4xl font-medium ${accent.text}`}>
                      {isLeadership ? (
                        <img src={vxLogo.url} alt="" aria-hidden className="h-10 w-auto" />
                      ) : (
                        initials(m.role)
                      )}
                      
                    </div>
                  )}
                  <div className="vx-team-description flex flex-1 flex-col">
                    <p className="text-lg font-semibold">{m.role}</p>
                    {m.name && m.name !== "Member Name" && (
                      <p className={`mt-1 text-sm ${accent.text}`}>{m.name}</p>
                    )}
                    {m.note && (
                      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{m.note}</p>
                    )}
                    {m.name && m.name !== "Member Name" && (
                      <p className={`mt-4 font-mono text-[11px] uppercase tracking-wider ${accent.text}`}>
                        Read profile <span aria-hidden="true">→</span>
                      </p>
                    )}
                  </div>
                </article>
              );

              return m.name && m.name !== "Member Name" ? (
                <Link
                  key={m.role}
                  to="/people/$slug"
                  params={{ slug: memberSlug(m) }}
                  aria-label={`Read the profile of ${m.name}`}
                  className={`text-left transition-colors ${accent.hoverBorder}`}
                >
                  {card}
                </Link>
              ) : (
                <div key={m.role}>{card}</div>
              );
            })}
          </div>
        </section>
        );
      })}
      <div className="pb-20" />
    </>
  );
}
