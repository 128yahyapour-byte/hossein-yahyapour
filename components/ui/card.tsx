import { cn } from "@/lib/utils";

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-card text-card-foreground shadow-card transition duration-300",
        className
      )}
      {...props}
    />
  );
}

export function Badge({
  tone = "accent",
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  tone?: "accent" | "gold" | "neutral";
}) {
  const tones = {
    accent: "bg-accent-soft text-accent border-accent/25",
    gold: "bg-amber-400/10 text-amber-600 dark:text-amber-400 border-amber-400/25",
    neutral: "bg-muted text-muted-foreground border-border",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-semibold",
        tones[tone],
        className
      )}
      {...props}
    />
  );
}
