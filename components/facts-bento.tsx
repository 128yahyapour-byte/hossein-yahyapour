"use client";

import { Card } from "@/components/ui/card";
import { Counter } from "@/components/counter";
import { Reveal } from "@/components/reveal";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Bento grid of résumé facts with count-up numbers. */
export function FactsBento({ compact = false }: { compact?: boolean }) {
  const { t } = useI18n();
  const items = compact ? t.facts.items.slice(0, 3) : t.facts.items;

  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-4",
        compact ? "lg:grid-cols-3" : "lg:grid-cols-4"
      )}
    >
      {items.map((item, i) => (
        <Reveal key={item.label} delay={i * 0.07}>
          <Card className="h-full p-6 hover:-translate-y-1 hover:shadow-lift">
            <Counter
              value={item.value}
              suffix={item.suffix}
              className="block bg-gradient-to-br from-accent to-blue-500 bg-clip-text text-4xl font-black text-transparent"
            />
            <p className="mt-2 text-sm font-light text-muted-foreground">
              {item.label}
            </p>
          </Card>
        </Reveal>
      ))}
    </div>
  );
}
