import type { Metadata } from "next";
import { FactsBento } from "@/components/facts-bento";
import { SkillsGrid } from "@/components/skills-grid";
import { SectionHeader } from "@/components/section-header";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/card";
import { personal } from "@/lib/data";
import { withBase } from "@/lib/utils";
import type { Locale } from "@/lib/locales";
import fa from "@/lib/dictionaries/fa";
import en from "@/lib/dictionaries/en";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = locale === "en" ? en : fa;
  return { title: t.nav.about, description: t.meta.description };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = (raw === "en" ? "en" : "fa") as Locale;
  const t = locale === "en" ? en : fa;

  return (
    <div className="mx-auto max-w-4xl px-5 py-14 sm:py-20">
      {/* Editorial opening */}
      <Reveal>
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-start">
          <img
            src={withBase("/avatar.webp")}
            alt={t.hero.name}
            width={1100}
            height={1560}
            className="h-56 w-44 shrink-0 rounded-2xl border border-border bg-card object-cover object-top shadow-card sm:h-72 sm:w-56"
          />
          <div>
            <p className="text-sm font-medium text-accent">{t.aboutTeaser.title}</p>
            <h1 className="mt-3 text-3xl font-black leading-snug tracking-tight sm:text-4xl">
              {t.aboutTeaser.lead}
            </h1>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge tone="neutral">{personal.born[locale]}</Badge>
              <Badge tone="neutral">{personal.based[locale]}</Badge>
              <Badge tone="gold">
                <span dir="ltr">MBA / DBA</span>
              </Badge>
            </div>
          </div>
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <div className="mt-8 columns-1 gap-10 text-base font-light leading-9 text-muted-foreground sm:columns-2">
          <p className="mb-4">{t.aboutTeaser.body1}</p>
          <p>{t.aboutTeaser.body2}</p>
        </div>
      </Reveal>

      {/* Values */}
      <section className="mt-20">
        <SectionHeader title={t.values.title} subtitle={t.values.subtitle} />
        <div className="grid gap-5 md:grid-cols-3">
          {t.values.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08} className="h-full">
              <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-card">
                <p className="text-sm font-bold text-accent">{`0${i + 1}`}</p>
                <h3 className="mt-2 font-extrabold">{item.title}</h3>
                <p className="mt-2 text-sm font-light text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Quick facts */}
      <section className="mt-20">
        <SectionHeader title={t.facts.title} />
        <FactsBento />
      </section>

      {/* Skills */}
      <section className="mt-20">
        <SectionHeader title={t.skills.title} subtitle={t.skills.subtitle} />
        <SkillsGrid />
      </section>
    </div>
  );
}
