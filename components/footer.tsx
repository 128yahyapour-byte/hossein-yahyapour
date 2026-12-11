"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { contact } from "@/lib/data";
import { withBase } from "@/lib/utils";
import { MailIcon, PhoneIcon, SendIcon, InstagramIcon } from "@/components/ui/icons";

export function Footer() {
  const { locale, t } = useI18n();

  const links = [
    { href: `/${locale}/about/`, label: t.nav.about },
    { href: `/${locale}/experience/`, label: t.nav.experience },
    { href: `/${locale}/projects/`, label: t.nav.projects },
    { href: `/${locale}/contact/`, label: t.nav.contact },
  ];

  return (
    <footer className="mt-24 border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-3">
        <div>
          <p className="text-lg font-extrabold">
            {(() => {
              const [first, ...rest] = t.hero.name.split(" ");
              return (
                <>
                  {first} <span className="text-accent">{rest.join(" ")}</span>
                </>
              );
            })()}
          </p>
          <p className="mt-2 max-w-56 text-sm text-muted-foreground">
            {t.footer.tagline}
          </p>
        </div>

        <nav aria-label={t.a11y.footerNav}>
          <p className="text-sm font-bold text-muted-foreground">{t.footer.nav}</p>
          <ul className="mt-3 space-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-bold text-muted-foreground">{t.footer.reach}</p>
          <ul className="mt-3 space-y-2">
            <li>
              <a
                href={contact.phoneHref}
                className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent"
              >
                <PhoneIcon width={15} height={15} />
                <span dir="ltr">{contact.phoneDisplay[locale]}</span>
              </a>
            </li>
            <li>
              <a
                href={contact.emailHref}
                className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent"
              >
                <MailIcon width={15} height={15} />
                <span dir="ltr">{contact.email}</span>
              </a>
            </li>
            <li>
              <a
                href={contact.telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent"
              >
                <SendIcon width={15} height={15} />
                <span dir="ltr">{`@${contact.telegramHandle}`}</span>
              </a>
            </li>
            <li>
              <a
                href={contact.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent"
              >
                <InstagramIcon width={15} height={15} />
                <span dir="ltr">{`@${contact.instagramHandle}`}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-5 text-xs text-muted-foreground/70">
          <p>
            {t.footer.madeWith}{" "}
            <span aria-hidden="true">😄</span>
            <span aria-hidden="true"> · </span>
            {t.footer.rights}
          </p>
          <a
            href={withBase("/docs/design-system.md")}
            className="border-b border-border pb-0.5 transition-colors hover:border-accent hover:text-accent"
          >
            {t.footer.design}
          </a>
        </div>
      </div>
    </footer>
  );
}
