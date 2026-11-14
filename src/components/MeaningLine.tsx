const pairs = [
  [
    { label: "Vision", color: "neutral" },
    { label: "Experience", color: "accent" },
  ],
  [
    { label: "Expectation", color: "neutral" },
    { label: "Expression", color: "primary" },
  ],
] as const;

function colorClass(color: string, neutral: string) {
  if (color === "accent") return "text-accent";
  if (color === "primary") return "text-primary";
  return neutral;
}

/**
 * "Vision · Experience · Expectation · Expression" set bold in the display face.
 * Two unbreakable pairs keep the line whole: on wide screens all four words sit
 * on one line, below that they break into two balanced centred lines with no
 * separator left dangling at an edge.
 */
export function MeaningLine({
  className = "",
  neutral = "text-foreground",
  dot = "text-foreground/30",
  compact = false,
}: {
  className?: string;
  neutral?: string;
  dot?: string;
  compact?: boolean;
}) {
  return (
    <p className={`meaning-line flex flex-col ${compact ? "items-start gap-y-1 font-semibold" : "items-center gap-y-1 lg:flex-row lg:gap-x-3"} ${className}`}>
      {pairs.map((pair, i) => (
        <span key={i} className={`inline-flex items-center ${compact ? "gap-x-1.5" : "gap-x-3"}`}>
          {i === 1 && !compact && <span className={`hidden lg:inline ${dot}`}>·</span>}
          {pair.map((w, j) => (
            <span key={w.label} className={`inline-flex items-center ${compact ? "gap-x-1.5" : "gap-x-3"}`}>
              <span className={colorClass(w.color, neutral)}>{w.label}</span>
              {j === 0 && <span className={dot}>·</span>}
            </span>
          ))}
        </span>
      ))}
    </p>
  );
}
