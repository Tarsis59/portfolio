import type { SiteContent } from "@/content";
import { Github } from "@/components/ui/Icon";

export function Fundamentals({ content }: { content: SiteContent }) {
  const { fundamentals, ui } = content;
  return (
    <section id="fundamentos" aria-labelledby="fundamentos-titulo" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id="fundamentos-titulo" className="font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
          {ui.fundamentalsTitle}
        </h2>
        <ul className="mt-12 divide-y divide-border/70 border-y border-border/70">
          {fundamentals.map((f) => (
            <li key={f.title} className="grid gap-2 py-6 sm:grid-cols-[minmax(0,5fr)_minmax(0,5fr)_auto] sm:items-center sm:gap-8">
              <h3 className="font-display text-lg font-semibold">{f.title}</h3>
              <p className="text-muted">{f.text}</p>
              {f.repoUrl ? (
                <a href={f.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium hover:text-glow">
                  <Github size={16} />
                  {ui.seeCode}
                </a>
              ) : (
                <span className="text-sm text-muted sm:min-w-[7rem]" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
