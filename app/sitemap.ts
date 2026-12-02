import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const LAST_MODIFIED = new Date("2026-12-02");

export default function sitemap(): MetadataRoute.Sitemap {
  const pair = (pt: string, en: string, priority: number): MetadataRoute.Sitemap => [
    { url: `${SITE_URL}${pt}`, lastModified: LAST_MODIFIED, priority, alternates: { languages: { "pt-BR": `${SITE_URL}${pt}`, en: `${SITE_URL}${en}` } } },
    { url: `${SITE_URL}${en}`, lastModified: LAST_MODIFIED, priority, alternates: { languages: { "pt-BR": `${SITE_URL}${pt}`, en: `${SITE_URL}${en}` } } },
  ];
  return [...pair("/", "/en", 1), ...pair("/cv", "/en/cv", 0.6)];
}
