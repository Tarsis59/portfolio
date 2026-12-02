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
        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border/70 bg-border/70 md:grid-cols-2">
          {projects.map((p) => (
            <li key={p.slug} id={`projeto-${p.slug}`} className="flex flex-col bg-bg p-6 sm:p-8">
              <p className="text-sm text-accent-2">{p.kind}</p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em]">{p.title}</h3>
              <p className="mt-3 flex-1 text-pretty leading-relaxed text-muted">{p.description}</p>
              <p className="mt-5 text-sm text-muted">{p.stack.join(" · ")}</p>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
                {p.repoUrl ? (
                  <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium hover:text-glow">
                    <Github size={16} />
                    {ui.seeCode}
                  </a>
                ) : null}
                {p.liveUrl ? (
                  <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium hover:text-glow">
                    {ui.seeLive}
                    <ArrowUpRight size={16} />
                  </a>
                ) : null}
                {p.privateNote ? <span className="text-muted">{p.privateNote}</span> : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
