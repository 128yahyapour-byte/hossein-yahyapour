"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";
import { useI18n } from "@/lib/i18n";
import { GlobeIcon } from "@/components/ui/icons";

/** FA/EN switch: keeps the current path, swaps the locale segment. */
export function LocaleSwitch() {
  const { locale, t } = useI18n();
  const pathname = usePathname();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const switchLocale = () => {
    const target = locale === "fa" ? "en" : "fa";
    const rest = pathname.split("/").slice(2).join("/");
    const href = `/${target}${rest ? `/${rest}` : "/"}`;
    startTransition(() => router.push(href));
  };

  return (
    <button
      onClick={switchLocale}
      disabled={pending}
      aria-label={t.lang.toggle}
      title={t.lang.toggle}
      className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-sm font-semibold text-muted-foreground transition-colors hover:border-accent hover:text-accent disabled:opacity-40"
    >
      <GlobeIcon width={16} height={16} />
      {locale === "fa" ? "EN" : "فا"}
    </button>
  );
}
