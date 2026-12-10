"use client";

import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { ArrowIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/reveal";

/** Final conversion block, shared across pages. */
export function CtaSection() {
  const { locale, t } = useI18n();

  return (
    <Reveal>
      <section className="rounded-3xl border border-border bg-gradient-to-b from-accent-soft to-transparent p-10 text-center shadow-card">
        <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
          {t.cta.title}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm font-light text-muted-foreground sm:text-base">
          {t.cta.subtitle}
        </p>
        <Button
          href={`/${locale}/contact/`}
          size="lg"
          className="mt-7 mx-auto rtl:[&>svg]:rotate-180"
        >
          {t.cta.button}
          <ArrowIcon width={18} height={18} />
        </Button>
      </section>
    </Reveal>
  );
}
