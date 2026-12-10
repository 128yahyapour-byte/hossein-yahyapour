"use client";

import { useI18n } from "@/lib/i18n";
import { ventures } from "@/lib/data";
import { Card, Badge } from "@/components/ui/card";
import { Reveal } from "@/components/reveal";

/** Venture cards: full Persian name on the cover, plain-text domain, no link. */
export function ProjectsGrid({ limit }: { limit?: number }) {
  const { locale } = useI18n();
  const items = limit ? ventures.slice(0, limit) : ventures;

  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {items.map((v, i) => (
        <Reveal key={v.slug} delay={Math.min(i * 0.05, 0.25)} className="h-full">
          <Card className="group flex h-full flex-col overflow-hidden hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift">
            {/* Cover: full Persian name on a gradient tile */}
            <div
              aria-hidden="true"
              className="relative flex h-28 items-center justify-center bg-gradient-to-br from-accent/15 via-blue-500/10 to-transparent px-4"
            >
              <span className="bg-gradient-to-br from-accent to-blue-500 bg-clip-text text-2xl font-black text-transparent">
                {v.name}
              </span>
              <Badge
                tone={v.role === "founder" ? "gold" : "accent"}
                className="absolute top-3 end-3"
              >
                {v.roleLabel[locale]}
              </Badge>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-base font-extrabold">{v.name}</h3>
                <Badge tone="neutral" className="ms-auto">
                  <span dir="ltr">{v.years[locale]}</span>
                </Badge>
              </div>
              <p className="mt-2 flex-1 text-sm font-light text-muted-foreground">
                {v.desc[locale]}
              </p>
              {/* Internet address only — plain text, no link */}
              <p dir="ltr" className="mt-4 text-xs font-medium text-muted-foreground">
                {v.domain}
              </p>
            </div>
          </Card>
        </Reveal>
      ))}
    </div>
  );
}
