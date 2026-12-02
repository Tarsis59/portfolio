import type { SiteContent } from "@/content";

type Props = { services: SiteContent["services"]; title: string };

export function Services({ services, title }: Props) {
  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <h2
          id="servicos-titulo"
          className="font-display text-3xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:sticky lg:top-28 lg:self-start"
        >
          {title}
        </h2>
        <ul className="border-t border-border/70">
          {services.map((s) => (
            <li
              key={s.title}
              className="group relative grid gap-3 border-b border-border/70 py-8 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-8"
            >
              <span
                aria-hidden
                className="absolute -left-4 top-1/2 hidden h-px w-0 bg-lime transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-3 sm:block"
              />
              <h3 className="font-display text-xl font-semibold tracking-[-0.01em] transition-colors group-hover:text-glow">
                {s.title}
              </h3>
              <p className="text-pretty leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
