import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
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
  return { title: t.nav.contact, description: t.meta.description };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = locale === "en" ? en : fa;

  return (
    <div className="mx-auto max-w-4xl px-5 py-14 sm:py-20">
      <SectionHeader title={t.contact.title} subtitle={t.contact.subtitle} />
      <ContactForm />
    </div>
  );
}
