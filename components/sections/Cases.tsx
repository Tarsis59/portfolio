import type { SiteContent } from "@/content";
import { CaseArticle } from "./CaseArticle";

export function Cases({ content }: { content: SiteContent }) {
  const { cases, ui } = content;
  const labels = { problem: ui.problem, solution: ui.solution, results: ui.results, teamBadge: ui.teamBadge };
  return (
    <section id="casos" aria-labelledby="casos-titulo" className="relative scroll-mt-16 pt-24 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2
          id="casos-titulo"
          className="max-w-4xl text-balance font-display text-3xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl"
        >
          {ui.casesTitle}
        </h2>
        <div className="relative mt-12 lg:pl-10">
          {/* The hero's wire runs on through every case: each case is a station on it. */}
          <span
            aria-hidden
            className="absolute -top-40 bottom-0 left-[5px] hidden w-px bg-gradient-to-b from-transparent via-accent-2/70 to-border lg:block"
          />
          {cases.map((item) => (
            <CaseArticle key={item.slug} item={item} labels={labels} />
          ))}
        </div>
      </div>
    </section>
  );
}
