"use client";

import { useI18n } from "@/lib/i18n";
import { skillGroups } from "@/lib/data";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/reveal";

export function SkillsGrid() {
  const { locale } = useI18n();

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {skillGroups.map((group, i) => (
        <Reveal key={group.key} delay={i * 0.08} className="h-full">
          <Card className="relative h-full overflow-hidden p-6 hover:-translate-y-1 hover:border-accent/40">
            {/* top hairline */}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-l from-accent via-blue-500 to-amber-400 opacity-60"
            />
            <h3 className="font-bold text-accent">{group.title[locale]}</h3>
            <ul className="mt-4 space-y-2">
              {group.items[locale].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-light text-muted-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
      ))}
    </div>
  );
}
