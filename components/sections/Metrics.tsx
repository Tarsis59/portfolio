import type { Locale, Metric } from "@/content";
import { formatContributions } from "@/lib/format";
import { Counter } from "@/components/ui/Counter";

type Props = { metrics: Metric[]; contributions: number | undefined; locale: Locale; title: string };

export function Metrics({ metrics, contributions, locale, title }: Props) {
  return (
    <section id="numeros" aria-labelledby="numeros-titulo" className="relative border-y border-border/70 bg-bg-2/60">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16">
        <h2 id="numeros-titulo" className="font-display text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
          {title}
        </h2>
        <dl className="mt-8 grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-0">
          {metrics.map((m, i) => {
            const value = m.source === "github" ? formatContributions(contributions, locale) : m.value;
            return (
              <div
                key={m.id}
                className={`flex flex-col gap-2 lg:px-8 ${i === 0 ? "lg:pl-0" : "lg:border-l lg:border-border/70"}`}
              >
                <dt className="order-2 font-display text-base font-medium text-text">{m.label}</dt>
                <dd className="order-1 font-display text-[clamp(2.6rem,5vw,3.6rem)] font-semibold leading-none tracking-[-0.03em]">
                  <Counter to={value} className={m.id === "contrib" ? "text-lime" : m.id === "cost" ? "text-accent-2" : ""} />
                </dd>
                <dd className="order-3 max-w-[30ch] text-sm leading-relaxed text-muted">{m.context}</dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
