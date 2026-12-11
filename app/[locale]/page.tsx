import { Hero } from "@/components/hero";
import { TrustBar } from "@/components/trust-bar";
import { FactsBento } from "@/components/facts-bento";
import { SkillsGrid } from "@/components/skills-grid";
import { Timeline } from "@/components/timeline";
import { ProjectsGrid } from "@/components/projects-grid";
import { CtaSection } from "@/components/cta";
import { SectionHeader } from "@/components/section-header";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import fa from "@/lib/dictionaries/fa";
import en from "@/lib/dictionaries/en";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = locale === "en" ? en : fa;

  return (
    <>
      <Hero />
      <TrustBar />

      {/* About teaser — editorial lead + quick facts bento */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader title={t.aboutTeaser.title} />
            <Reveal>
              <p className="text-xl font-bold leading-relaxed">
                {t.aboutTeaser.lead}
              </p>
              <p className="mt-4 text-sm font-light leading-8 text-muted-foreground sm:text-base">
                {t.aboutTeaser.body1}
              </p>
              <p className="mt-3 text-sm font-light leading-8 text-muted-foreground sm:text-base">
                {t.aboutTeaser.body2}
              </p>
              <Button
                href={`/${locale}/about/`}
                variant="ghost"
                className="mt-4 px-0 hover:bg-transparent hover:underline"
              >
                {t.aboutTeaser.more}
              </Button>
            </Reveal>
          </div>
          <div>
            <Reveal>
              <p className="mb-4 text-sm font-semibold text-muted-foreground">
                {t.facts.title}
              </p>
            </Reveal>
            <FactsBento />
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="mx-auto max-w-6xl px-5 pb-4">
        <SectionHeader title={t.skills.title} subtitle={t.skills.subtitle} />
        <SkillsGrid />
      </section>

      {/* Experience — full chronological timeline on the index */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <SectionHeader title={t.experience.title} subtitle={t.experience.subtitle} />
        <Timeline />
        <Reveal>
          <Button
            href={`/${locale}/projects/`}
            variant="ghost"
            className="mt-10 px-0 hover:bg-transparent hover:underline"
          >
            {t.nav.projects}
          </Button>
        </Reveal>
      </section>

      {/* Projects — full narrative showcase */}
      <section className="mx-auto max-w-6xl px-5 pb-4">
        <SectionHeader title={t.projects.title} subtitle={t.projects.subtitle} />
        <ProjectsGrid limit={6} />
        <Reveal>
          <Button
            href={`/${locale}/projects/`}
            variant="ghost"
            className="mt-10 px-0 hover:bg-transparent hover:underline"
          >
            {t.nav.projects}
          </Button>
        </Reveal>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-16">
        <CtaSection />
      </div>
    </>
  );
}
