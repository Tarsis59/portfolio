import { describe, expect, it } from "vitest";
import { buildMailtoUrl, buildQuoteMessage, buildWhatsAppUrl, quoteSchema, type Quote } from "@/lib/quote";

const base: Quote = {
  name: "Maria Souza",
  company: "Loja Exemplo",
  contact: "maria@example.com",
  type: "agente",
  deadline: "30 dias",
  description: "Preciso de um agente para responder clientes no WhatsApp.",
};

describe("quote", () => {
  it("builds a message with name, type label and description", () => {
    const m = buildQuoteMessage(base, "pt");
    expect(m).toContain("Maria Souza");
    expect(m).toContain("Agente de WhatsApp");
    expect(m).toContain(base.description);
  });

  it("round-trips special characters through WhatsApp and e-mail", () => {
    const q = { ...base, description: "Preciso de CRM & agente #1? Sim!\nLinha 2 😀 ção" };
    const m = buildQuoteMessage(q, "pt");
    const wa = new URL(buildWhatsAppUrl(m));
    expect(wa.origin + wa.pathname).toBe("https://wa.me/5573998489747");
    expect(wa.searchParams.get("text")).toBe(m);
    const mail = buildMailtoUrl(q, "pt");
    expect(mail.startsWith("mailto:tarsiscarvalhobarreto@gmail.com?")).toBe(true);
    const params = new URLSearchParams(mail.split("?")[1]);
    expect(params.get("body")).toBe(m);
  });

  it("validates description length", () => {
    expect(quoteSchema.safeParse({ ...base, description: "123456789" }).success).toBe(false);
    expect(quoteSchema.safeParse({ ...base, description: "a".repeat(1500) }).success).toBe(true);
    expect(quoteSchema.safeParse({ ...base, description: "a".repeat(1501) }).success).toBe(false);
  });

  it("accepts an empty optional company and deadline", () => {
    expect(quoteSchema.safeParse({ ...base, company: "", deadline: "" }).success).toBe(true);
  });

  it("writes the message in English for the English site", () => {
    expect(buildQuoteMessage(base, "en")).toContain("WhatsApp agent");
  });
});
