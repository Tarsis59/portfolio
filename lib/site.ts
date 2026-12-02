import type { Locale } from "@/content/schema";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://tarsis-barreto.vercel.app").replace(/\/$/, "");

/** Public path for a locale: Portuguese has no prefix, English lives under /en. */
export function localePath(locale: Locale, path = "/"): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  if (locale === "pt") return clean || "/";
  return `/en${clean}`;
}

export const htmlLang = (locale: Locale) => (locale === "pt" ? "pt-BR" : "en");
