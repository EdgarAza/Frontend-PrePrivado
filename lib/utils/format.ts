import { LOCALE } from "@/lib/constants";

const dateFormatter = new Intl.DateTimeFormat(LOCALE, { dateStyle: "medium" });

const numberFormatter = new Intl.NumberFormat(LOCALE);

export function formatNumber(value: number): string {
  return Number.isFinite(value) ? numberFormatter.format(value) : "—";
}

/** Acepta el formato de MySQL `YYYY-MM-DD HH:mm:ss` en todos los navegadores. */
export function formatDate(value: string): string {
  const date = new Date(value.replace(" ", "T"));
  return Number.isNaN(date.getTime()) ? "—" : dateFormatter.format(date);
}

export function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}
