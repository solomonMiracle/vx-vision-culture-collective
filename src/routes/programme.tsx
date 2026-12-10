import { createFileRoute, Link } from "@tanstack/react-router";
import { QRCodeSVG } from "qrcode.react";
import { ArrowDown, ArrowUpRight, CalendarDays, Clock3, Download, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/SectionHeading";
import { conferenceDocuments, conferenceEvent, programmeEntries, programmeSpeakers, slidoURL } from "@/lib/conference-programme";
import { pageHead } from "@/lib/seo";
import flyer from "@/assets/vx-tech-conference-flyer.jpg.asset.json";

export const Route = createFileRoute("/programme")({
  staticData: { sitemap: true },
  head: () => pageHead(
    "Conference Programme | VX International Tech Conference UK 2026",
    "The official VX conference programme for 10 December 2026 in Manchester. Session times, speakers, venue directions and conference documents, from 14:45 to 18:00 GMT.",
    "/programme",
  ),
  component: ProgrammePage,
});

function ProgrammePage() {
  return (
    <>
      <section className="border-b border-border bg-ink">
        <div className="mx-auto max-w-7xl px-6 py-10 sm:py-14">
          <p className="eyebrow text-accent">{conferenceEvent.name}</p>
          <h1 className="mt-4 font-display-hero text-4xl tracking-normal sm:text-6xl">Conference programme<span className="text-primary">.</span></h1>
          <p className="mt-4 text-lg text-muted-foreground">{conferenceEvent.theme}</p>
          <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <p className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-accent" />{conferenceEvent.date}</p>
            <p className="flex items-center gap-2"><Clock3 className="h-4 w-4 text-accent" />{conferenceEvent.time}</p>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border pt-5">
            <p className="flex max-w-lg items-start gap-2 text-sm text-muted-foreground"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{conferenceEvent.address}</p>
            <a href="#schedule" className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-foreground">View schedule <ArrowDown className="h-4 w-4" /></a>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16 lg:py-16">
        <section id="schedule" className="min-w-0 scroll-mt-24">
          <SectionHeading number="01" label="Thursday · GMT" title="The afternoon, in order." />
          <ol className="border-t border-border">
            {programmeEntries.map((entry) => (
              <li key={entry.time} className={`grid gap-3 border-b border-border sm:grid-cols-[9rem_1fr] sm:gap-6 ${entry.kind === "break" ? "py-4" : "py-6"}`}>
                <div className="flex items-center gap-3 sm:items-start">
                  <span className={`h-2 w-2 shrink-0 sm:mt-1.5 ${entry.kind === "break" ? "bg-muted-foreground" : "bg-primary"}`} aria-hidden />
                  <p className="whitespace-nowrap font-mono text-sm text-accent">{entry.time}</p>
                </div>
                <div className="min-w-0">
                  <h3 className={entry.kind === "break" ? "text-base font-medium text-muted-foreground" : "text-lg font-medium leading-relaxed sm:text-xl"}>{entry.title}</h3>
                  {entry.detail && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{entry.detail}</p>}
                  {entry.items && (
                    <ul className="mt-4 space-y-3 border-l border-border pl-4">
                      {entry.items.map((item) => (
                        <li key={item.time} className="grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-4">
                          <span className="font-mono text-xs text-muted-foreground sm:pt-1">{item.time}</span>
                          <span><span className="font-medium">{item.name}</span>{item.role && <span className="block text-sm text-muted-foreground">{item.role}</span>}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {entry.panel && (
                    <div className="mt-4 border-l border-border pl-4">
                      <ul className="grid gap-3 sm:grid-cols-2">
                        {entry.panel.members.map((m) => (
                          <li key={m.name}><span className="font-medium">{m.name}</span><span className="block text-sm text-muted-foreground">{m.org}</span></li>
                        ))}
                      </ul>
                      <p className="mt-4 text-sm"><span className="mr-2 font-mono text-xs tracking-widest text-accent">MODERATOR</span><span className="font-medium">{entry.panel.moderator.name}</span><span className="text-muted-foreground"> · {entry.panel.moderator.role}</span></p>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">Official conference programme. Timings may change on the day. Event partners: Manchester Metropolitan University and VizionMinds Technology.</p>

          <div className="mt-14">
            <SectionHeading number="02" label="On the programme" title="Speakers & contributors" />
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {programmeSpeakers.map((speaker) => (
                <li key={speaker.name} className="border-b border-border py-4">
                  {"slug" in speaker ? (
                    <Link to="/people/$slug" params={{ slug: speaker.slug }} className="flex items-center justify-between gap-3 font-medium transition-colors hover:text-accent">{speaker.name}<ArrowUpRight className="h-4 w-4 shrink-0 text-accent" /></Link>
                  ) : <p className="font-medium">{speaker.name}</p>}
                  {"role" in speaker && <p className="mt-1 text-sm text-accent">{speaker.role}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <aside className="min-w-0 lg:border-l lg:border-border lg:pl-8" aria-label="Attendee essentials">
          <p className="eyebrow text-accent">Attendee essentials</p>
          <h2 className="mt-4 text-2xl font-medium">Find the venue</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{conferenceEvent.address}</p>
          <Button asChild variant="outline" className="mt-5">
            <a href={conferenceEvent.mapsURL} target="_blank" rel="noopener noreferrer"><MapPin />Open in Maps<ArrowUpRight /></a>
          </Button>

          <h2 className="mt-10 text-xl font-medium">Ask a question</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Scan this code to open the live Q&A page, then send your question or vote on the
            questions you would most like answered.
          </p>
          <a
            href={slidoURL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open the VX conference live Q&A page"
            className="mt-5 block w-fit border border-border bg-white p-4"
          >
            <QRCodeSVG
              value={slidoURL}
              size={176}
              level="M"
              marginSize={2}
              title="VX conference live Q&A"
              className="h-44 w-44 max-w-full"
            />
          </a>
          <Button asChild variant="outline" className="mt-4">
            <a href={slidoURL} target="_blank" rel="noopener noreferrer">
              Open live Q&amp;A
              <ArrowUpRight />
            </a>
          </Button>

          <img src={flyer.url} alt="Official VX International Tech Conference UK flyer" className="mt-10 w-full max-w-80 border border-border object-contain" loading="lazy" />
          <h2 className="mt-8 text-xl font-medium">Conference documents</h2>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {conferenceDocuments.map((document) => (
              <li key={document.doc}>
                <a href={document.href} download={document.file}
                  onClick={() => window.__lovableEvents?.track?.("project.document_downloaded", { document: document.doc })}
                  className="group flex items-center justify-between gap-3 py-4 text-sm transition-colors hover:text-accent">
                  <span>{document.label}</span>
                  <span className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground group-hover:text-accent">{document.meta}<Download className="h-4 w-4" /></span>
                </a>
              </li>
            ))}
          </ul>
          <h2 className="mt-8 text-xl font-medium">Need assistance?</h2>
          <a href="mailto:info@vxsummit.com" className="mt-3 inline-flex items-center gap-2 text-sm text-accent hover:text-foreground"><Mail className="h-4 w-4" />info@vxsummit.com</a>
        </aside>
      </div>
    </>
  );
}