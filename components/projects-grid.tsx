"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { ventures, type Venture } from "@/lib/data";
import { Card, Badge } from "@/components/ui/card";
import { Reveal } from "@/components/reveal";

/** One venture card: click the cover (logo) to reveal the full story. */
function ProjectCard({ venture, index }: { venture: Venture; index: number }) {
  const { locale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const v = venture;

  return (
    <Reveal delay={Math.min(index * 0.05, 0.25)} className="h-full">
      <Card className="flex h-full flex-col overflow-hidden hover:border-accent/40">
        {/* Clickable cover = "logo", opens the details */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={`story-${v.slug}`}
          className="relative flex h-28 w-full items-center justify-center bg-gradient-to-br from-accent/15 via-blue-500/10 to-transparent px-4 transition-colors hover:from-accent/25"
        >
          <span className="bg-gradient-to-br from-accent to-blue-500 bg-clip-text text-2xl font-black text-transparent">
            {locale === "en" ? v.nameEn : v.name}
          </span>
          <Badge
            tone={v.role === "founder" ? "gold" : "accent"}
            className="absolute top-3 end-3"
          >
            {v.roleLabel[locale]}
          </Badge>
        </button>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="text-base font-extrabold">
              {locale === "en" ? v.nameEn : v.name}
            </h3>
            <Badge tone="neutral" className="ms-auto">
              <span dir="ltr">{v.years[locale]}</span>
            </Badge>
          </div>

          <p className="mt-1 text-xs font-semibold text-accent">
            {v.metrics[locale]}
          </p>
          <p className="mt-2 text-sm font-light text-muted-foreground">
            {v.desc[locale]}
          </p>

          {/* Full story, revealed on demand */}
          <AnimatePresence initial={false}>
            {open ? (
              <motion.div
                id={`story-${v.slug}`}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <p className="mt-3 border-t border-border pt-3 text-sm font-light leading-7 text-muted-foreground">
                  {v.story[locale]}
                </p>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="mt-3 w-fit text-sm font-semibold text-accent hover:underline"
          >
            {open ? t.projects.detailsClose : t.projects.detailsOpen}
          </button>

          {/* Internet address only — plain text, no link */}
          {v.domain ? (
            <p
              dir="ltr"
              className="mt-4 text-xs font-medium text-muted-foreground"
            >
              {v.domain}
            </p>
          ) : null}
        </div>
      </Card>
    </Reveal>
  );
}

/** Venture cards grid, oldest first so the journey reads chronologically. */
export function ProjectsGrid({ limit }: { limit?: number }) {
  const items = (limit ? ventures.slice(0, limit) : ventures).sort(
    (a, b) => a.startYear - b.startYear
  );

  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {items.map((v, i) => (
        <ProjectCard key={v.slug} venture={v} index={i} />
      ))}
    </div>
  );
}
