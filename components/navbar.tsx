"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { withBase, cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { DownloadIcon } from "@/components/ui/icons";
import { LocaleSwitch } from "@/components/locale-switch";
import { ThemeToggle } from "@/components/theme-toggle";

export function Navbar() {
  const { locale, t } = useI18n();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { key: "about", href: `/${locale}/about/`, label: t.nav.about },
    { key: "experience", href: `/${locale}/experience/`, label: t.nav.experience },
    { key: "projects", href: `/${locale}/projects/`, label: t.nav.projects },
    { key: "contact", href: `/${locale}/contact/`, label: t.nav.contact },
  ];

  const isActive = (href: string) => {
    const norm = (p: string) => p.replace(/\/+$/, "") || "/";
    return norm(pathname) === norm(href);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-border bg-background/75 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav
        aria-label={t.a11y.mainNav}
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5"
      >
        <Link
          href={`/${locale}/`}
          className="whitespace-nowrap text-lg font-extrabold tracking-tight"
        >
          {(() => {
            const [first, ...rest] = t.hero.name.split(" ");
            return (
              <>
                {first} <span className="text-accent">{rest.join(" ")}</span>
              </>
            );
          })()}
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                isActive(link.href)
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <LocaleSwitch />
          <ThemeToggle />
          <Button
            href={withBase("/resume.pdf")}
            variant="secondary"
            size="md"
            className="hidden sm:inline-flex"
            aria-label={t.nav.resume}
          >
            <DownloadIcon width={16} height={16} />
            {t.nav.resume}
          </Button>
        </div>
      </nav>

      {/* Mobile anchor row */}
      <nav
        aria-label={t.a11y.mainNav}
        className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-5 pb-3 md:hidden"
      >
        {links.map((link) => (
          <Link
            key={link.key}
            href={link.href}
            aria-current={isActive(link.href) ? "page" : undefined}
            className={cn(
              "whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm transition-colors",
              isActive(link.href)
                ? "bg-muted font-semibold text-foreground"
                : "text-muted-foreground"
            )}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
