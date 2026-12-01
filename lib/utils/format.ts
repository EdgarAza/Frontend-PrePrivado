import { CURRENCY, LOCALE } from "@/lib/constants";

const dateFormatter = new Intl.DateTimeFormat(LOCALE, {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

const numberFormatter = new Intl.NumberFormat(LOCALE);

const moneyFormatter = new Intl.NumberFormat(LOCALE, {
  style: "currency",
  currency: CURRENCY,
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatNumber(value: number): string {
  return Number.isFinite(value) ? numberFormatter.format(value) : "—";
}

/** Formato guatemalteco: `Q 1,250.00`. */
export function formatCurrency(value: number | string): string {
  const amount = Number(value);

  if (!Number.isFinite(amount)) return "—";

  return moneyFormatter.format(amount).replace(/^(Q)\s*/, "$1 ");
}

/** Muestra fechas de MySQL como `dd/MM/yyyy`. */
export function formatDate(value: string | null | undefined): string {
  if (!value) return "—";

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
