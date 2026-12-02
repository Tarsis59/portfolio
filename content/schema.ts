import { z } from "zod";

export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

const text = z.string().min(1);

export const metricSchema = z.object({
  id: z.enum(["tests", "cost", "agent", "contrib"]),
  value: text,
  label: text,
  context: text,
  source: z.enum(["static", "github"]),
});
export const caseStepSchema = z.object({ id: text, label: text, detail: text });
export const caseStudySchema = z.object({
  slug: text,
  title: text,
  client: text,
  team: z.boolean(),
  problem: text,
  solution: text,
  results: z.array(text).min(1),
  steps: z.array(caseStepSchema).min(3).max(6),
  stack: z.array(text).min(1),
});
export const projectSchema = z.object({
  slug: text,
  title: text,
  kind: text,
  description: text,
  stack: z.array(text).min(1),
  repoUrl: z.string().url().optional(),
  liveUrl: z.string().url().optional(),
  privateNote: z.string().optional(),
});
export const jobSchema = z.object({
  company: text,
  role: text,
  period: text,
  place: text,
  highlights: z.array(text).min(1),
  stack: z.array(text).min(1),
});
export const stackGroupSchema = z.object({
  area: text,
  items: z.array(z.object({ name: text, icon: z.string().optional() })).min(1),
});

export const siteContentSchema = z.object({
  profile: z.object({ name: text, title: text, tagline: text, summary: text }),
  metrics: z.array(metricSchema).length(4),
  services: z.array(z.object({ title: text, text })).length(4),
  cases: z.array(caseStudySchema).min(1),
  projects: z.array(projectSchema).min(1),
  experience: z.array(jobSchema).min(1),
  stack: z.array(stackGroupSchema).min(1),
  fundamentals: z.array(z.object({ title: text, text, repoUrl: z.string().url().optional() })),
  education: z.object({ degree: text, school: text, period: text }),
  languages: z.array(text),
  contact: z.object({
    email: z.string().email(),
    whatsapp: z.string().regex(/^\d{12,13}$/),
    whatsappDisplay: text,
    linkedin: z.string().url(),
    github: z.string().url(),
  }),
  ui: z.record(z.string(), z.string()),
});

export type Metric = z.infer<typeof metricSchema>;
export type CaseStep = z.infer<typeof caseStepSchema>;
export type CaseStudy = z.infer<typeof caseStudySchema>;
export type Project = z.infer<typeof projectSchema>;
export type Job = z.infer<typeof jobSchema>;
export type StackGroup = z.infer<typeof stackGroupSchema>;
export type SiteContent = z.infer<typeof siteContentSchema>;
