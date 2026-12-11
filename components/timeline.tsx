"use client";

import { useI18n } from "@/lib/i18n";
import { ventures } from "@/lib/data";
import { Badge } from "@/components/ui/card";
import { Reveal } from "@/components/reveal";

/** Vertical career timeline, oldest venture first, scroll-revealed. */
export function Timeline({ limit }: { limit?: number }) {
  const { locale } = useI18n();
  // Oldest first, so a visitor can follow the founder's journey from the start.
  const items = (limit ? ventures.slice(0, limit) : ventures).sort(
    (a, b) => a.startYear - b.startYear
  );

  return (
    <ol className="relative space-y-10 ps-8">
      {/* Rail */}
      <div
        aria-hidden="true"
        className="absolute inset-y-2 start-[7px] w-0.5 rounded bg-border"
      />
      {items.map((v, i) => (
        <li key={v.slug} className="relative">
          <span
            aria-hidden="true"
            className="absolute -start-8 top-2 size-3.5 rounded-full border-[3px] border-accent bg-background shadow-[0_0_0_4px_var(--accent-soft)]"
          />
          <Reveal delay={Math.min(i * 0.05, 0.25)}>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="text-lg font-extrabold">
                {locale === "en" ? v.nameEn : v.name}
              </h3>
              {v.domain ? (
                <span dir="ltr" className="text-sm font-medium text-muted-foreground">
                  {v.domain}
                </span>
              ) : null}
              <Badge tone="gold">
                <span dir="ltr">{v.years[locale]}</span>
              </Badge>
            </div>
            <p className="mt-1 text-xs font-semibold text-accent">
              {v.metrics[locale]}
            </p>
            <p className="mt-1 max-w-prose text-sm font-light text-muted-foreground">
              {v.desc[locale]}
            </p>
            <Badge
              tone={v.role === "founder" ? "gold" : "accent"}
              className="mt-3"
            >
              {v.roleLabel[locale]}
            </Badge>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
