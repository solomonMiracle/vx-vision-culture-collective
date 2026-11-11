import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Our Team — VX" },
      { name: "description", content: "Meet the people behind VX tech summits and conferences: leadership, publicity, tech and events teams." },
      { property: "og:title", content: "Our Team — VX" },
      { property: "og:description", content: "Meet the leadership, publicity, tech and events teams behind VX." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Team,
});

type Member = { name: string; role: string };
const groups: { title: string; members: Member[] }[] = [
  { title: "Leadership", members: [
    { name: "Member Name", role: "Chair" },
    { name: "Member Name", role: "Vice Chair" },
    { name: "Member Name", role: "General Secretary" },
    { name: "Member Name", role: "Treasurer" },
  ] },
  { title: "Publicity Team", members: [
    { name: "Member Name", role: "Head of Publicity" },
    { name: "Member Name", role: "Social Media Lead" },
    { name: "Member Name", role: "Content & Media" },
  ] },
  { title: "Tech Team", members: [
    { name: "Member Name", role: "Head of Technology" },
    { name: "Member Name", role: "Web & Platform Developer" },
    { name: "Member Name", role: "Production & AV" },
  ] },
  { title: "Events & Partnerships", members: [
    { name: "Member Name", role: "Events Coordinator" },
    { name: "Member Name", role: "Partnerships Lead" },
    { name: "Member Name", role: "Volunteer Coordinator" },
  ] },
];

const initials = (role: string) => role.split(/\s+/).filter((w) => /^[A-Z]/.test(w)).slice(0, 2).map((w) => w[0]).join("");

function Team() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pb-12 pt-24">
        <p className="eyebrow mb-4 text-primary animate-rise">The people behind VX</p>
        <h1 className="animate-rise font-display-x max-w-4xl text-5xl md:text-7xl">Meet the <span className="serif-accent text-accent">team.</span></h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">From leadership to publicity and tech, these are the people who make every VX summit happen.</p>
      </section>
      {groups.map((g) => (
        <section key={g.title} className="mx-auto max-w-7xl px-6 py-12">
          <h2 className="mb-8 border-b border-border pb-4 text-2xl font-semibold tracking-tight">{g.title}</h2>
          <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
            {g.members.map((m, i) => (
              <article key={m.role} style={{ animationDelay: `${i * 80}ms` }} className="animate-rise group rounded-sm border border-border bg-card/50 p-3 md:p-6 transition-colors hover:border-primary/60">
                <div className="flex aspect-square w-full items-center justify-center rounded-sm bg-gradient-vx text-3xl md:text-5xl font-semibold text-primary-foreground/90 transition-transform group-hover:scale-[1.02]">
                  {initials(m.role)}
                </div>
                <p className="mt-3 md:mt-5 font-semibold md:text-lg">{m.name}</p>
                <p className="text-sm text-accent">{m.role}</p>
              </article>
            ))}
          </div>
        </section>
      ))}
      <div className="pb-20" />
    </>
  );
}
