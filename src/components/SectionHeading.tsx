import type { ReactNode } from "react";

export function SectionHeading({ number, label, title, description, numberClass = "text-accent" }: {
  number: string;
  label: string;
  title: ReactNode;
  description?: string;
  numberClass?: string;
}) {
  return (
    <div className={`mb-10 grid gap-5 lg:mb-12 lg:items-end ${description ? "lg:grid-cols-[1fr_22rem]" : ""}`}>
      <div>
        <p className="section-label mb-5"><span className={`font-mono ${numberClass}`}>{number}</span><span>{label}</span></p>
        <h2 className="font-display-x text-4xl leading-tight md:text-5xl">{title}</h2>
      </div>
      {description && <p className="max-w-lg text-sm leading-relaxed text-muted-foreground lg:border-l lg:border-border lg:pl-6">{description}</p>}
    </div>
  );
}