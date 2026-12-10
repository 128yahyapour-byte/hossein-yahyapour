/** Base path for hosting under a sub-path (GitHub Pages project sites). */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBase(path: string) {
  return `${BASE_PATH}${path}`;
}

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export function toPersianDigits(input: string | number) {
  return String(input).replace(/\d/g, (d) => PERSIAN_DIGITS[+d]);
}

/** Localize a number for the active locale (Persian digits in fa). */
export function localizeNumber(value: number, locale: string) {
  return locale === "fa" ? toPersianDigits(value) : String(value);
}
