import { CURRENCY, LOCALE } from "@/lib/constants";

const currencyFormatter = new Intl.NumberFormat(LOCALE, {
  style: "currency",
  currency: CURRENCY,
  minimumFractionDigits: 2,
});

const dateFormatter = new Intl.DateTimeFormat(LOCALE, { dateStyle: "medium" });

const numberFormatter = new Intl.NumberFormat(LOCALE);

export function formatCurrency(value: number): string {
  return Number.isFinite(value) ? currencyFormatter.format(value) : "—";
}

export function formatNumber(value: number): string {
  return Number.isFinite(value) ? numberFormatter.format(value) : "—";
}

export function formatDate(value: string): string {
  const date = new Date(value);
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
