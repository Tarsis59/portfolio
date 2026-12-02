import type { Locale, SiteContent } from "@/content";
import { QuoteForm } from "./QuoteForm";
import { Download, Github, Linkedin, Mail, Whatsapp } from "@/components/ui/Icon";

export function Contact({ locale, content }: { locale: Locale; content: SiteContent }) {
  const { ui, contact } = content;
  const rows = [
    { href: `mailto:${contact.email}`, label: ui.email, value: contact.email, icon: Mail },
    { href: `https://wa.me/${contact.whatsapp}`, label: ui.phone, value: contact.whatsappDisplay, icon: Whatsapp },
    { href: contact.linkedin, label: "LinkedIn", value: "társis-barreto-59u59", icon: Linkedin },
    { href: contact.github, label: "GitHub", value: "Tarsis59", icon: Github },
  ];
  return (
    <section id="contato" aria-labelledby="contato-titulo" className="relative scroll-mt-16 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id="contato-titulo" className="font-display text-[clamp(2.4rem,7vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
          {ui.contactTitle}
        </h2>
        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 [&>*]:min-w-0">
          <div>
            <h3 className="font-display text-xl font-semibold">{ui.forRecruiters}</h3>
            <ul className="mt-5 divide-y divide-border/70 border-y border-border/70">
              {rows.map(({ href, label, value, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex min-h-14 items-center gap-4 py-3 transition-colors hover:text-glow"
                  >
                    <Icon size={18} />
                    <span className="w-24 shrink-0 text-sm text-muted">{label}</span>
                    <span className="min-w-0 font-medium [overflow-wrap:anywhere]">{value}</span>
                  </a>
                </li>
              ))}
            </ul>
            <a href={ui.cvFile} download className="mt-6 inline-flex min-h-11 items-center gap-2 font-medium text-accent-2 hover:text-glow">
              <Download size={17} />
              {ui.downloadCvLong}
            </a>
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold">{ui.forClients}</h3>
            <div className="mt-5">
              <QuoteForm locale={locale} ui={ui} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
