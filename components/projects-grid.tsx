"use client";

import { useI18n } from "@/lib/i18n";
import { ventures } from "@/lib/data";
import { Card, Badge } from "@/components/ui/card";
import { Reveal } from "@/components/reveal";
import { ExternalLinkIcon } from "@/components/ui/icons";

/** Venture cards: gradient cover + monogram, role badge, external link. */
export function ProjectsGrid({ limit }: { limit?: number }) {
  const { locale, t } = useI18n();
  const items = limit ? ventures.slice(0, limit) : ventures;

  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {items.map((v, i) => (
        <Reveal key={v.slug} delay={Math.min(i * 0.05, 0.25)} className="h-full">
          <Card className="group flex h-full flex-col overflow-hidden hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift">
            {/* Cover: gradient tile with the venture monogram (screenshot can replace it) */}
            <div
              aria-hidden="true"
              className="relative flex h-28 items-center justify-center bg-gradient-to-br from-accent/15 via-blue-500/10 to-transparent"
            >
              <span
                dir="ltr"
                className="bg-gradient-to-br from-accent to-blue-500 bg-clip-text text-4xl font-black text-transparent"
              >
                {v.name.slice(0, 2)}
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
                <span dir="ltr" className="text-xs font-semibold text-accent">
                  {v.domain}
                </span>
                <Badge tone="neutral" className="ms-auto">
                  <span dir="ltr">{v.years[locale]}</span>
                </Badge>
              </div>
              <p className="mt-2 flex-1 text-sm font-light text-muted-foreground">
                {v.desc[locale]}
              </p>
              {v.url !== "#" ? (
                <a
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                >
                  {t.projects.visit}
                  <ExternalLinkIcon
                    width={15}
                    height={15}
                    className="transition-transform group-hover:-translate-y-0.5"
                  />
                </a>
              ) : null}
            </div>
          </Card>
        </Reveal>
      ))}
    </div>
  );
}
