import type { SiteContent } from "@/content";
import { ArrowUpRight, Github } from "@/components/ui/Icon";

export function Projects({ content }: { content: SiteContent }) {
  const { projects, ui } = content;
  return (
    <section id="projetos" aria-labelledby="projetos-titulo" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id="projetos-titulo" className="font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
          {ui.projectsTitle}
        </h2>
        <ul className="mt-12 border-b border-border/70">
          {projects.map((p, i) => (
            <li
              key={p.slug}
              id={`projeto-${p.slug}`}
              className="grid gap-x-12 gap-y-4 border-t border-border/70 py-10 sm:py-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
            >
              <div>
                <h3
                  className={`font-display font-semibold tracking-[-0.025em] ${
                    i === 0 ? "text-3xl sm:text-5xl" : "text-2xl sm:text-3xl"
                  }`}
                >
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-accent-2">{p.kind}</p>
              </div>
              <div className="flex flex-col">
                <p className={`text-pretty leading-relaxed ${i === 0 ? "text-lg text-text" : "text-muted"}`}>{p.description}</p>
                <p className="mt-4 text-sm text-muted">{p.stack.join(" · ")}</p>
                <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
                  {p.repoUrl ? (
                    <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-medium hover:text-glow">
                      <Github size={16} />
                      {ui.seeCode}
                    </a>
                  ) : null}
                  {p.liveUrl ? (
                    <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 font-medium hover:text-glow">
                      {ui.seeLive}
                      <ArrowUpRight size={16} />
                    </a>
                  ) : null}
                  {p.privateNote ? <span className="text-muted">{p.privateNote}</span> : null}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
