"use client";

import { useI18n } from "@/lib/i18n";
import { contact } from "@/lib/data";
import { withBase } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/card";
import { MailIcon } from "@/components/ui/icons";
import { HeroReveal } from "@/components/reveal";

export function Hero() {
  const { locale, t } = useI18n();

  return (
    <section className="relative overflow-hidden">
      {/* Aurora background, purely decorative */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="aurora-blob aurora-blob-1" />
        <div className="aurora-blob aurora-blob-2" />
      </div>

      <div className="mx-auto flex max-w-6xl flex-col-reverse items-start gap-10 px-5 pb-16 pt-14 sm:pt-20 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <HeroReveal delay={0}>
            <p className="text-sm font-medium text-accent">{t.hero.kicker}</p>
          </HeroReveal>

          <HeroReveal delay={0.08}>
            <h1 className="mt-4 text-4xl font-black leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
              {t.hero.name}
            </h1>
          </HeroReveal>

          <HeroReveal delay={0.16}>
            <Badge tone="gold" className="mt-4">
              <span dir="ltr">{t.hero.degrees}</span>
            </Badge>
            <p className="mt-5 text-lg font-light leading-8 text-muted-foreground sm:text-xl sm:leading-9">
              {t.hero.positioning}
            </p>
          </HeroReveal>

          <HeroReveal delay={0.26}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href={`/${locale}/contact/`} size="lg">
                <MailIcon width={18} height={18} />
                {t.hero.ctaContact}
              </Button>
              <Button href={`/${locale}/projects/`} variant="secondary" size="lg">
                {t.nav.projects}
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground/70">
              {t.hero.trust}
            </p>
          </HeroReveal>
        </div>

        {/* Professional portrait (public/avatar.png) */}
        <HeroReveal delay={0.2}>
          <img
            src={withBase("/avatar.webp")}
            alt={t.hero.name}
            width={1100}
            height={1560}
            loading="eager"
            className="h-72 w-56 rounded-3xl border border-border bg-card object-cover object-top shadow-lift sm:h-96 sm:w-72 lg:h-[26rem] lg:w-80"
          />
        </HeroReveal>
      </div>

      {/* Phone/email quick reach, part of hero credibility */}
      <HeroReveal delay={0.34} className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-5 text-sm text-muted-foreground">
          <a href={contact.phoneHref} className="hover:text-accent">
            {t.contact.phoneLabel}:{" "}
            <span dir="ltr" className="font-medium">
              {contact.phoneDisplay[locale]}
            </span>
          </a>
          <a href={contact.emailHref} className="hover:text-accent">
            {t.contact.emailLabel}:{" "}
            <span dir="ltr" className="font-medium">
              {contact.email}
            </span>
          </a>
        </div>
      </HeroReveal>
    </section>
  );
}
