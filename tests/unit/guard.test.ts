import { describe, expect, it } from "vitest";
import { checkText } from "@/lib/guard";

const rules = (t: string, b?: string[]) => checkText(t, b).map((v) => v.rule);

describe("checkText", () => {
  it("allows the owner's own phone", () => {
    expect(checkText("ligue (73) 99848-9747 ou 5573998489747")).toEqual([]);
  });
  it("flags any other Brazilian phone", () => {
    expect(rules("ligue (11) 91234-5678")).toContain("phone");
  });
  it("flags a CPF", () => {
    expect(rules("CPF 123.456.789-09")).toContain("cpf");
  });
  it("flags a CNPJ", () => {
    expect(rules("CNPJ 12.345.678/0001-90")).toContain("cnpj");
  });
  it("flags a private IP but not localhost", () => {
    expect(rules("host 10.0.0.5")).toContain("ipv4");
    expect(checkText("http://127.0.0.1:3000")).toEqual([]);
  });
  it("flags third-party emails but not the owner's", () => {
    expect(rules("fulano@empresa.com")).toContain("email");
    expect(checkText("tarsiscarvalhobarreto@gmail.com")).toEqual([]);
  });
  it("allows reserved example domains used in test fixtures", () => {
    expect(checkText("maria@example.com e joao@test.example.org")).toEqual([]);
  });
  it("flags a Supabase project URL", () => {
    expect(rules("https://abcdefghijklmnopqrst.supabase.co")).toContain("supabase-ref");
  });
  it("flags blocklisted names as whole words only", () => {
    expect(rules("Acme Corp contratou", ["acme"])).toContain("blocklist");
    expect(checkText("acmeist", ["acme"])).toEqual([]);
  });
  it("does not flag plain integer constants as phones", () => {
    expect(checkText("seed = (seed * 16807) % 2147483647")).toEqual([]);
  });
  it("still flags an unformatted phone with country code", () => {
    expect(rules("wa.me/5511912345678")).toContain("phone");
  });
  it("does not flag version numbers or dates", () => {
    expect(checkText("Next.js 16.4.6, versão 0.187.0, em 2026-12-02")).toEqual([]);
  });
});
