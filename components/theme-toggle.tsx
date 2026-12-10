"use client";

import { useTheme } from "@/lib/theme";
import { useI18n } from "@/lib/i18n";
import { MoonIcon, SunIcon } from "@/components/ui/icons";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const { t } = useI18n();

  return (
    <button
      onClick={toggle}
      aria-label={t.theme.toggle}
      title={t.theme.toggle}
      className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:border-accent hover:text-accent"
    >
      {theme === "dark" ? (
        <SunIcon width={18} height={18} />
      ) : (
        <MoonIcon width={18} height={18} />
      )}
    </button>
  );
}
