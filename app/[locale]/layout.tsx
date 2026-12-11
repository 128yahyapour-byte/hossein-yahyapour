import type { Metadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import { Vazirmatn, Inter } from "next/font/google";
import "../globals.css";
import { LocaleProvider } from "@/lib/i18n";
import { isLocale } from "@/lib/locales";
import { ThemeProvider, themeInitScript } from "@/lib/theme";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import fa from "@/lib/dictionaries/fa";
import en from "@/lib/dictionaries/en";
import { contact } from "@/lib/data";

const vazir = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazir",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export function generateStaticParams() {
  return [{ locale: "fa" }, { locale: "en" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = locale === "en" ? en : fa;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t.meta.title,
      template: `%s | ${t.hero.name}`,
    },
    description: t.meta.description,
    alternates: {
      canonical: `/${locale}/`,
      languages: { fa: "/fa/", en: "/en/" },
    },
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      type: "website",
      locale: locale === "fa" ? "fa_IR" : "en_US",
      siteName: t.hero.name,
    },
    twitter: { card: "summary", title: t.meta.title, description: t.meta.description },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = locale === "en" ? en : fa;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Hossein Yahyapour",
    alternateName: "حسین یحیی‌پور",
    email: contact.email,
    telephone: "+989358424402",
    jobTitle: "Founder & Business Development Strategist",
    description: t.meta.description,
    knowsLanguage: ["fa", "en"],
  };

  return (
    <html
      lang={locale}
      dir={locale === "fa" ? "rtl" : "ltr"}
      className={`${vazir.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      {/* App Router: no manual <head>. next/script with beforeInteractive
          injects the theme script into <head> before first paint. */}
      <body className="font-sans">
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
        <Script
          id="person-jsonld"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <LocaleProvider locale={locale}>
            <a
              href="#content"
              className="sr-only focus:not-sr-only focus:absolute focus:start-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-foreground"
            >
              {t.skip}
            </a>
            <Navbar />
            <main id="content">{children}</main>
            <Footer />
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
