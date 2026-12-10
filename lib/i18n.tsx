"use client";

import { createContext, useContext } from "react";
import fa from "./dictionaries/fa";
import en from "./dictionaries/en";

export const locales = ["fa", "en"] as const;
export type Locale = (typeof locales)[number];

export type Dict = typeof fa;

const dictionaries: Record<Locale, Dict> = { fa, en };

type I18nCtx = { locale: Locale; t: Dict };

const Ctx = createContext<I18nCtx>({ locale: "fa", t: fa });

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <Ctx.Provider value={{ locale, t: dictionaries[locale] }}>
      {children}
    </Ctx.Provider>
  );
}

export function useI18n() {
  return useContext(Ctx);
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
