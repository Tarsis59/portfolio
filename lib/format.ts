import type { Locale } from "@/content/schema";

const FLOOR = 3300;

export function formatContributions(n: number | undefined, locale: Locale): string {
  const safe = typeof n === "number" && Number.isFinite(n) ? n : 0;
  const value = Math.max(FLOOR, Math.floor(safe / 100) * 100);
  return `${value.toLocaleString(locale === "pt" ? "pt-BR" : "en-US")}+`;
}
