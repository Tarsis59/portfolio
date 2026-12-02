import type { Locale, SiteContent } from "@/content";
import { Github, Linkedin, Mail, Whatsapp } from "@/components/ui/Icon";

export function Footer({ locale, content }: { locale: Locale; content: SiteContent }) {
  const { contact, ui, profile } = content;
  const year = 2026;
  const links = [
    { href: `mailto:${contact.email}`, label: ui.email, icon: Mail },
    { href: `https://wa.me/${contact.whatsapp}`, label: ui.phone, icon: Whatsapp },
    { href: contact.linkedin, label: "LinkedIn", icon: Linkedin },
    { href: contact.github, label: "GitHub", icon: Github },
  ];

  return (
    <footer className="relative z-10 border-t border-border/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 text-sm text-muted sm:px-6 md:flex-row md:items-center md:justify-between">
        <p>
          © {year} {profile.name} · {locale === "pt" ? "Itabuna, Bahia" : "Itabuna, Brazil"}
        </p>
        <ul className="flex flex-wrap items-center gap-2">
          {links.map(({ href, label, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-2 rounded-md px-2.5 py-1.5 transition-colors hover:text-text"
              >
                <Icon size={16} />
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="https://github.com/Tarsis59/portfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md px-2.5 py-1.5 underline decoration-border underline-offset-4 transition-colors hover:text-text"
            >
              {ui.footerCode}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
