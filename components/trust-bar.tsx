"use client";

import { useI18n } from "@/lib/i18n";
import { ventures } from "@/lib/data";

/** Soft marquee of the venture names — the résumé's own trust bar. */
export function TrustBar() {
  const { locale } = useI18n();
  const items = [...ventures, ...ventures]; // duplicated for a seamless loop

  return (
    <section aria-label="products" className="border-y border-border">
      <div className="mx-auto max-w-6xl px-5 py-6">
        <p className="mb-4 text-xs font-semibold text-muted-foreground">
          محصولات
        </p>
      </div>
      <div className="overflow-hidden" dir="ltr">
        <div className="marquee-track gap-4 pb-6">
          {items.map((v, i) => (
            <span
              key={`${v.slug}-${i}`}
              dir="ltr"
              className="flex items-baseline gap-2 whitespace-nowrap rounded-xl border border-border bg-card px-5 py-2.5 text-sm shadow-card"
            >
              <span className="font-bold">
                {locale === "en" ? v.nameEn : v.name}
              </span>
              {v.domain ? (
                <span className="text-xs text-muted-foreground">{v.domain}</span>
              ) : null}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
