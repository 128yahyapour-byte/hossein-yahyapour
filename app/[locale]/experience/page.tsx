import type { Metadata } from "next";
import { Timeline } from "@/components/timeline";
import { SectionHeader } from "@/components/section-header";
import fa from "@/lib/dictionaries/fa";
import en from "@/lib/dictionaries/en";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = locale === "en" ? en : fa;
  return { title: t.nav.experience, description: t.meta.description };
}

export default async function ExperiencePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = locale === "en" ? en : fa;

  return (
    <div className="mx-auto max-w-4xl px-5 py-14 sm:py-20">
      <SectionHeader title={t.experience.title} subtitle={t.experience.subtitle} />
      <Timeline />
    </div>
  );
}
