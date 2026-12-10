"use client";

import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";
import { localizeNumber } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";

/** Count-up number: animates once when scrolled into view, localized digits. */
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
  const inView = useInView(ref, { once: true, margin: "-48px" });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: 1600, bounce: 0 });

  useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, value, mv]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const render = (v: number) => {
      el.textContent = localizeNumber(Math.round(v), locale) + suffix;
    };
    render(spring.get());
    return spring.on("change", render);
  }, [spring, locale, suffix]);

  return (
    <span ref={ref} className={className}>
      {localizeNumber(0, locale) + suffix}
    </span>
  );
}
