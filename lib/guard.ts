export type Violation = { rule: string; match: string };

const OWN_PHONE = "73998489747";
const ALLOWED_EMAILS = new Set(["tarsiscarvalhobarreto@gmail.com", "noreply@anthropic.com"]);
const ALLOWED_IPS = new Set(["127.0.0.1", "0.0.0.0"]);

const PATTERNS: { rule: string; re: RegExp; allow?: (m: string) => boolean }[] = [
  { rule: "cpf", re: /(?<!\d)\d{3}\.\d{3}\.\d{3}-\d{2}(?!\d)/g },
  { rule: "cnpj", re: /(?<!\d)\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}(?!\d)/g },
  {
    rule: "phone",
    re: /(?<![\d.])(?:\+?55[\s-]?)?\(?\d{2}\)?[\s-]?9?\d{4}[\s-]?\d{4}(?![\d.])/g,
    allow: (m) => {
      const digits = m.replace(/\D/g, "");
      if (digits.endsWith(OWN_PHONE)) return true;
      // A bare digit run is only a phone in the international form 55 + DDD + number.
      return /^\d+$/.test(m) && !/^55\d{10,11}$/.test(m);
    },
  },
  {
    rule: "ipv4",
    re: /(?<![\d.])(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)(?![\d.])/g,
    allow: (m) => ALLOWED_IPS.has(m),
  },
  {
    rule: "email",
    re: /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+/g,
    allow: (m) =>
      ALLOWED_EMAILS.has(m.toLowerCase()) || /@(?:[a-z0-9-]+\.)*example\.(?:com|org|net)$/i.test(m),
  },
  { rule: "supabase-ref", re: /\b[a-z]{20}\.supabase\.co\b/g },
];

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function checkText(text: string, blocklist: string[] = []): Violation[] {
  const out: Violation[] = [];
  for (const { rule, re, allow } of PATTERNS) {
    for (const m of text.matchAll(re)) {
      if (!allow?.(m[0])) out.push({ rule, match: m[0] });
    }
  }
  for (const term of blocklist.map((t) => t.trim()).filter(Boolean)) {
    const re = new RegExp(`(?<![\\p{L}\\p{N}])${escape(term)}(?![\\p{L}\\p{N}])`, "giu");
    for (const m of text.matchAll(re)) out.push({ rule: "blocklist", match: m[0] });
  }
  return out;
}
