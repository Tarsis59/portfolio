import Link from "next/link";
import type { Locale, SiteContent } from "@/content";
import { localePath } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";
import { Download } from "@/components/ui/Icon";

type Props = { locale: Locale; ui: SiteContent["ui"]; name: string };

export function Navbar({ locale, ui, name }: Props) {
  const other: Locale = locale === "pt" ? "en" : "pt";
  const links = [
    { href: "#casos", label: ui.navProjects },
    { href: "#experiencia", label: ui.navExperience },
    { href: "#stack", label: ui.navStack },
    { href: "#contato", label: ui.navContact },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border/60 bg-bg/70 backdrop-blur-md">
      <nav
        aria-label={locale === "pt" ? "Principal" : "Main"}
        className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6"
      >
        <a href="#inicio" className="flex items-center gap-2.5 font-display text-sm font-semibold tracking-tight">
          <span
            aria-hidden
            className="grid size-8 place-items-center rounded-lg bg-accent text-[0.8rem] font-bold text-white shadow-[0_6px_20px_-6px_var(--accent)]"
          >
            TB
          </span>
          <span className="hidden sm:inline">{name}</span>
        </a>

        <ul className="hidden items-center gap-1 text-sm text-muted md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded-md px-3 py-2 transition-colors hover:text-text">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <Link
            href={localePath(other)}
            hrefLang={other === "pt" ? "pt-BR" : "en"}
            lang={other === "pt" ? "pt-BR" : "en"}
            className="rounded-md px-2.5 py-2 text-sm text-muted transition-colors hover:text-text"
          >
            {ui.switchTo}
          </Link>
          <ThemeToggle label={ui.themeToggle} />
          <a
            href={ui.cvFile}
            download
            className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-sm font-medium transition-colors hover:border-accent hover:bg-accent hover:text-white"
          >
            <Download size={16} />
            {ui.downloadCv}
          </a>
        </div>
      </nav>
    </header>
  );
}
