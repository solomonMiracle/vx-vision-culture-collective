import { Link } from "@tanstack/react-router";
import type { Member } from "@/lib/team";

export function MemberProfile({ member }: { member: Member }) {
 return <section className="mx-auto max-w-7xl px-6 py-20">
 <Link to="/team" className="text-sm text-accent">← VX team</Link>
 <p className="eyebrow mt-8 text-primary">VX {member.role}</p>
 <h1 className="mt-3 max-w-4xl font-display-hero text-4xl sm:text-5xl">{member.name}</h1>
 {member.note && <p className="mt-4 max-w-3xl text-accent">{member.note}</p>}
        <div className="grid gap-8 p-6 md:grid-cols-[minmax(0,240px)_minmax(0,1fr)]">
          {member.photo && (
            <div className="portrait-frame relative aspect-[4/5] w-full max-w-[240px] overflow-hidden self-start border border-border">
              <img src={member.photo} alt={member.name} className="h-full w-full object-cover object-top" />
            </div>
          )}
          <div>
            {member.bio?.map((p) => (
              <p key={p} className="mb-4 text-sm leading-relaxed text-muted-foreground">{p}</p>
            ))}
            {member.roles && (
              <div className="mt-6 border-t border-border pt-4">
                <p className="eyebrow text-muted-foreground">Roles and programmes</p>
                <dl className="mt-3 space-y-3">
                  {member.roles.map((r) => (
                    <div key={r.label}>
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-accent">{r.label}</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{r.detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            {member.links && (
              <div className="mt-6 border-t border-border pt-4">
                <p className="eyebrow text-muted-foreground">More about {member.name}</p>
                <ul className="mt-3 space-y-2">
                  {member.links.map((l) => (
                    <li key={l.url}>
                      <a
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-accent underline-offset-4 hover:underline"
                      >
                        {l.label} <span aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {member.stats && (
              <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden border border-border bg-border sm:grid-cols-4">
                {member.stats.map((s) => (
                  <div key={s.label} className="bg-background p-4">
                    <p className="font-display-hero text-2xl text-accent">{s.value}</p>
                    <p className="mt-1 text-[11px] leading-snug text-muted-foreground">{s.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
 </section>;
}
