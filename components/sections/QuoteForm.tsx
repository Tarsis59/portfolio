"use client";

import { useState } from "react";
import type { Locale, SiteContent } from "@/content";
import { QUOTE_TYPES, buildMailtoUrl, buildQuoteMessage, buildWhatsAppUrl, quoteSchema, type Quote } from "@/lib/quote";
import { Mail, Whatsapp } from "@/components/ui/Icon";
import { openExternal } from "@/lib/open-external";

type Props = { locale: Locale; ui: SiteContent["ui"] };
type Errors = Partial<Record<keyof Quote, string>>;

const typeKey = { crm: "typeCrm", agente: "typeAgente", automacao: "typeAutomacao", site: "typeSite", outro: "typeOutro" } as const;

export function QuoteForm({ locale, ui }: Props) {
  const [values, setValues] = useState<Quote>({ name: "", company: "", contact: "", type: "agente", deadline: "", description: "" });
  const [errors, setErrors] = useState<Errors>({});
  const parsed = quoteSchema.safeParse(values);
  const msg = (field: keyof Quote) =>
    locale === "pt"
      ? { name: "Informe seu nome (2 a 80 letras).", contact: "Informe um e-mail ou WhatsApp para a resposta.", description: "Conte um pouco mais (10 a 1500 caracteres)." }[field as "name"] ?? "Confira este campo."
      : { name: "Enter your name (2 to 80 characters).", contact: "Enter an email or WhatsApp for the reply.", description: "Tell me a bit more (10 to 1500 characters)." }[field as "name"] ?? "Check this field.";

  const submit = (e: { preventDefault: () => void }) => {
    e.preventDefault();
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) next[issue.path[0] as keyof Quote] = msg(issue.path[0] as keyof Quote);
      setErrors(next);
      const first = Object.keys(next)[0];
      if (first) document.getElementById(`orc-${first}`)?.focus();
      return;
    }
    setErrors({});
    openExternal(buildWhatsAppUrl(buildQuoteMessage(parsed.data, locale)));
  };

  const set = (k: keyof Quote) => (e: { target: { value: string } }) => setValues((v) => ({ ...v, [k]: e.target.value }));
  const field =
    "mt-2 w-full rounded-xl border border-border bg-bg px-4 py-3 text-base text-text placeholder:text-muted/70 transition-colors focus:border-accent-2 focus:outline-none aria-[invalid=true]:border-red-400";
  const label = "text-sm font-medium";
  const err = (k: keyof Quote) =>
    errors[k] ? (
      <p id={`orc-${k}-erro`} className="mt-1.5 text-sm text-red-300">
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k: keyof Quote) => ({
    id: `orc-${k}`,
    "aria-invalid": Boolean(errors[k]),
    "aria-describedby": errors[k] ? `orc-${k}-erro` : undefined,
  });

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="orc-name" className={label}>{ui.formName}</label>
        <input {...a11y("name")} autoComplete="name" value={values.name} onChange={set("name")} className={field} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="orc-company" className={label}>{ui.formCompany}</label>
        <input {...a11y("company")} autoComplete="organization" value={values.company} onChange={set("company")} className={field} />
      </div>
      <div>
        <label htmlFor="orc-contact" className={label}>{ui.formContact}</label>
        <input {...a11y("contact")} autoComplete="email" value={values.contact} onChange={set("contact")} className={field} />
        {err("contact")}
      </div>
      <div>
        <label htmlFor="orc-type" className={label}>{ui.formType}</label>
        <select {...a11y("type")} value={values.type} onChange={set("type")} className={field}>
          {QUOTE_TYPES.map((t) => (
            <option key={t} value={t}>{ui[typeKey[t]]}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="orc-deadline" className={label}>{ui.formDeadline}</label>
        <input {...a11y("deadline")} value={values.deadline} onChange={set("deadline")} className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="orc-description" className={label}>{ui.formDescription}</label>
        <textarea {...a11y("description")} rows={5} value={values.description} onChange={set("description")} className={`${field} resize-y`} />
        {err("description")}
      </div>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <button
          type="submit"
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-medium text-white shadow-[0_14px_34px_-14px_var(--accent)] transition-shadow hover:shadow-[0_18px_44px_-12px_var(--accent)]"
        >
          <Whatsapp size={17} />
          {ui.formSubmit}
        </button>
        <a
          href={parsed.success ? buildMailtoUrl(parsed.data, locale) : `mailto:tarsiscarvalhobarreto@gmail.com`}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-5 py-2.5 font-medium transition-colors hover:border-accent-2"
        >
          <Mail size={17} />
          {ui.formEmail}
        </a>
      </div>
    </form>
  );
}
