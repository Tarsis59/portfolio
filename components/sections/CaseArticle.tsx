"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { CaseStudy } from "@/content";
import { useMotionPrefs } from "@/components/providers/MotionProvider";
import { CaseDiagram } from "./CaseDiagram";

type Labels = { problem: string; solution: string; results: string; teamBadge: string };

export function CaseArticle({ item, labels }: { item: CaseStudy; labels: Labels }) {
  const ref = useRef<HTMLElement>(null);
  const { reduced } = useMotionPrefs();
  // null = not pinned (mobile, reduced motion, before setup): every step is shown.
  const [pinned, setPinned] = useState<number | null>(null);
  const progress = reduced || pinned === null ? 1 : pinned;

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || !window.matchMedia("(min-width: 1024px)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const update = (p: number) => setPinned(Math.min(1, p * 1.25));
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top+=64",
      end: "+=110%",
      pin: true,
      scrub: true,
      onRefresh: (self) => update(self.progress),
      onUpdate: (self) => update(self.progress),
    });
    return () => {
      st.kill();
      setPinned(null);
    };
  }, [reduced]);

  return (
    <article
      ref={ref}
      id={`caso-${item.slug}`}
      aria-labelledby={`caso-${item.slug}-titulo`}
      className="relative border-t border-border/70 bg-bg py-12 lg:flex lg:min-h-[calc(100svh-4rem)] lg:flex-col lg:justify-center"
    >
      <div className="relative">
        <span
          aria-hidden
          className="absolute -left-10 top-[1.05rem] hidden size-[11px] rounded-full border-2 border-accent-2 bg-bg shadow-[0_0_0_4px_var(--bg)] lg:block"
        />
        <h3
          id={`caso-${item.slug}-titulo`}
          className="max-w-4xl text-balance font-display text-2xl font-semibold leading-tight tracking-[-0.02em] sm:text-4xl"
        >
          {item.title}
        </h3>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
        <span>{item.client}</span>
        {item.team ? (
          <span className="rounded-full border border-accent-2/60 px-2.5 py-0.5 text-xs font-medium text-accent-2">
            {labels.teamBadge}
          </span>
        ) : null}
      </div>

      <div className="mt-10">
        <CaseDiagram steps={item.steps} progress={progress} />
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        <div>
          <h4 className="text-sm font-medium text-muted">{labels.problem}</h4>
          <p className="mt-2 text-pretty leading-relaxed">{item.problem}</p>
        </div>
        <div>
          <h4 className="text-sm font-medium text-muted">{labels.solution}</h4>
          <p className="mt-2 text-pretty leading-relaxed">{item.solution}</p>
        </div>
        <div>
          <h4 className="text-sm font-medium text-muted">{labels.results}</h4>
          <ul className="mt-2 space-y-2">
            {item.results.map((r) => (
              <li key={r} data-result className="flex gap-2.5 leading-snug">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-lime" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-8 text-sm text-muted">{item.stack.join(" · ")}</p>
    </article>
  );
}
