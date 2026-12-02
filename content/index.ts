import { pt } from "./pt";
import { en } from "./en";
import { siteContentSchema, type Locale, type SiteContent } from "./schema";
import stats from "./github-stats.json";

const parsed: Record<Locale, SiteContent> = {
  pt: siteContentSchema.parse(pt),
  en: siteContentSchema.parse(en),
};

export function getContent(locale: Locale): SiteContent {
  return parsed[locale];
}

export const githubStats: { contributions?: number; publicRepos?: number; updatedAt?: string } =
  stats;

export * from "./schema";
