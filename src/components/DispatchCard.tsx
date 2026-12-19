import type { dispatches } from "@/lib/platform";

type Dispatch = (typeof dispatches)[number];

/** Newsletter style announcement of one contributor. */
export function DispatchCard({ dispatch, issue }: { dispatch: Dispatch; issue: number }) {
  return (
    <article className="editorial-card flex flex-col overflow-hidden">
      <header className="flex items-center justify-between gap-3 border-b border-border px-5 py-3 font-mono text-[0.65rem] uppercase tracking-wider">
        <span className="text-foreground">VX Dispatch</span>
        <span className="text-muted-foreground">No. {String(issue).padStart(2, "0")} · {dispatch.edition}</span>
      </header>
      <div className="grid flex-1 grid-cols-[6.5rem_minmax(0,1fr)] gap-5 p-5 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:p-6">
        <img
          src={dispatch.photo}
          alt={dispatch.name}
          width={400}
          height={400}
          loading="lazy"
          className="aspect-square w-full rounded-sm object-cover object-top"
        />
        <div className="min-w-0">
          <p className="inline-block bg-primary px-2 py-1 font-mono text-[0.62rem] uppercase tracking-wider text-primary-foreground">{dispatch.tag}</p>
          <h3 className="mt-3 font-serif text-2xl leading-tight sm:text-[1.7rem]">{dispatch.headline}</h3>
        </div>
        <div className="col-span-2 border-t border-border pt-4">
          <p className="text-sm leading-relaxed text-muted-foreground">{dispatch.body}</p>
          <p className="mt-4 text-sm font-medium">{dispatch.name}<span className="block text-xs font-normal text-accent">{dispatch.role}</span></p>
        </div>
      </div>
    </article>
  );
}
