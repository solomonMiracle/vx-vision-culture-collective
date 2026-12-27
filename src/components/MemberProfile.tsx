import { Link } from "@tanstack/react-router";
import type { Member } from "@/lib/team";

export function MemberProfile({ member }: { member: Member }) {
 return <>
 <section className="vx-profile-hero">
   <div className="vx-wrap vx-profile-layout">
     <div className="vx-profile-copy">
       <Link to="/team" className="vx-text-link">← VX team</Link>
       <p className="vx-live-kicker mt-8">VX {member.role}</p>
       <h1>{member.name}</h1>
       {member.note && <p className="vx-profile-note">{member.note}</p>}
     </div>
     {member.photo && <div className="vx-profile-portrait"><img src={member.photo} alt={member.name} fetchPriority="high" /></div>}
   </div>
 </section>
 <section className="vx-profile-bio"><div className="vx-wrap vx-profile-content">
   <header><p className="vx-editorial-kicker">VX leadership &amp; team</p><h2>Biography.</h2></header>
          <div>
            {member.bio?.map((p) => (
              <p key={p} className="mb-5 text-base leading-relaxed text-muted-foreground">{p}</p>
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
                  <div key={s.label} className="bg-card p-4">
                    <p className="font-display-hero text-2xl text-accent">{s.value}</p>
                    <p className="mt-1 text-[11px] leading-snug text-muted-foreground">{s.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
 </section></>;
}
