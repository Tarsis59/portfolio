import { z } from "zod";
import type { Locale } from "@/content/schema";

export const QUOTE_TYPES = ["crm", "agente", "automacao", "site", "outro"] as const;

export const quoteSchema = z.object({
  name: z.string().trim().min(2).max(80),
  company: z.string().trim().max(80).optional().or(z.literal("")),
  contact: z.string().trim().min(5).max(120),
  type: z.enum(QUOTE_TYPES),
  deadline: z.string().trim().max(60).optional().or(z.literal("")),
  description: z.string().trim().min(10).max(1500),
});
export type Quote = z.infer<typeof quoteSchema>;

const WHATSAPP = "5573998489747";
const EMAIL = "tarsiscarvalhobarreto@gmail.com";

const TYPE_LABEL: Record<Locale, Record<Quote["type"], string>> = {
  pt: { crm: "CRM", agente: "Agente de WhatsApp", automacao: "Automação", site: "Site ou app", outro: "Outro" },
  en: { crm: "CRM", agente: "WhatsApp agent", automacao: "Automation", site: "Website or app", outro: "Other" },
};

export function buildQuoteMessage(q: Quote, locale: Locale): string {
  const pt = locale === "pt";
  const lines = [
    pt ? "Olá, Társis! Vim pelo seu portfólio e quero um orçamento." : "Hi Társis! I found your portfolio and would like a quote.",
    "",
    `${pt ? "Nome" : "Name"}: ${q.name}`,
    q.company ? `${pt ? "Empresa" : "Company"}: ${q.company}` : null,
    `${pt ? "Contato" : "Contact"}: ${q.contact}`,
    `${pt ? "Tipo de sistema" : "Type of system"}: ${TYPE_LABEL[locale][q.type]}`,
    q.deadline ? `${pt ? "Prazo" : "Deadline"}: ${q.deadline}` : null,
    "",
    q.description,
  ];
  return lines.filter((l) => l !== null).join("\n");
}

export const buildWhatsAppUrl = (message: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

export function buildMailtoUrl(q: Quote, locale: Locale): string {
  const subject = locale === "pt" ? `Orçamento: ${TYPE_LABEL.pt[q.type]} · ${q.name}` : `Quote: ${TYPE_LABEL.en[q.type]} · ${q.name}`;
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildQuoteMessage(q, locale))}`;
}
