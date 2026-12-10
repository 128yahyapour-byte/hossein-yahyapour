"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { localizeNumber } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";

/**
 * Count-up number: animates once on first entry (no scroll needed in the
 * single-viewport layout), localized digits, honors reduced motion.
 */
export function Counter({
  value,
  suffix = "",
  className,
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const { locale } = useI18n();
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const finalText = localizeNumber(value, locale) + suffix;
    if (reduce) {
      el.textContent = finalText;
      return;
    }
    // rAF tween with a hard timeout fallback so the final value always lands,
    // even if frames are throttled in the background.
    const duration = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = localizeNumber(Math.round(value * eased), locale) + suffix;
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const settle = window.setTimeout(() => {
      cancelAnimationFrame(raf);
      el.textContent = finalText;
    }, duration + 250);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(settle);
    };
  }, [value, locale, suffix, reduce]);

  return (
    <span ref={ref} className={className}>
      {localizeNumber(0, locale) + suffix}
    </span>
  );
}
