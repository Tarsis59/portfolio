import { describe, expect, it } from "vitest";
import { getContent } from "@/content";

const pt = getContent("pt");
const en = getContent("en");

describe("content", () => {
  it("parses both locales with the same shape", () => {
    expect(pt.metrics).toHaveLength(en.metrics.length);
    expect(pt.cases).toHaveLength(en.cases.length);
    expect(pt.projects).toHaveLength(en.projects.length);
    expect(pt.experience).toHaveLength(en.experience.length);
    expect(pt.stack).toHaveLength(en.stack.length);
  });

  it("has the four metrics in order with the verified values", () => {
    expect(pt.metrics.map((m) => m.id)).toEqual(["tests", "cost", "agent", "contrib"]);
    expect(pt.metrics.slice(0, 3).map((m) => m.value)).toEqual(["1.868", "−70%", "19/20"]);
    expect(pt.metrics.find((m) => m.id === "contrib")?.source).toBe("github");
    for (const m of [...pt.metrics, ...en.metrics]) expect(m.context.length).toBeGreaterThan(10);
  });

  it("marks the sports-network CRM as team work", () => {
    expect(pt.cases.find((c) => c.slug === "crm-rede-esportiva")?.team).toBe(true);
    expect(en.cases.find((c) => c.slug === "crm-rede-esportiva")?.team).toBe(true);
  });

  it("keeps private projects without code links", () => {
    for (const slug of ["aposta-site", "chat-interview"]) {
      const p = pt.projects.find((x) => x.slug === slug);
      expect(p?.repoUrl).toBeUndefined();
      expect(p?.privateNote).toBeTruthy();
    }
  });

  it("links public repos only to the owner's GitHub", () => {
    expect(pt.projects.find((p) => p.slug === "raio-x-2026")?.repoUrl).toBe(
      "https://github.com/Tarsis59/raio-x-2026",
    );
    const urls = [...pt.projects, ...en.projects].map((p) => p.repoUrl).filter(Boolean);
    for (const u of urls) expect(u).toMatch(/^https:\/\/github\.com\/Tarsis59\//);
  });

  it("lists the five jobs in order", () => {
    expect(pt.experience.map((j) => j.company)).toEqual([
      "Nogma",
      "WiseChats",
      "CroSoften",
      "CEPEDI",
      "UESC",
    ]);
  });
});
