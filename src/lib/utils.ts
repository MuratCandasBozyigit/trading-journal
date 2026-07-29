import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = "TRY"): string {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatPercent(value: number): string {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
}

export function calculatePnl(
  direction: "long" | "short",
  entry: number,
  exit: number,
  quantity: number,
  commission = 0,
  swap = 0
): { pnl: number; pnlPercent: number } {
  const diff = direction === "long" ? exit - entry : entry - exit;
  const pnl = diff * quantity - commission - swap;
  const pnlPercent = entry > 0 ? (diff / entry) * 100 : 0;
  return { pnl, pnlPercent };
}

export function generateMerchantOid(): string {
  return `TJ${Date.now()}${Math.random().toString(36).slice(2, 8)}`;
}
