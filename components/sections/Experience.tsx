"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { SiteContent } from "@/content";
import { useMotionPrefs } from "@/components/providers/MotionProvider";
import { Download } from "@/components/ui/Icon";

export function Experience({ content }: { content: SiteContent }) {
  const { experience, ui, education } = content;
  const line = useRef<HTMLSpanElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const { reduced } = useMotionPrefs();

  useEffect(() => {
    const el = line.current;
    if (reduced || !el || !list.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const tween = gsap.fromTo(
      el,
      { scaleY: 0 },
      { scaleY: 1, ease: "none", scrollTrigger: { trigger: list.current, start: "top 75%", end: "bottom 60%", scrub: true } },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      el.style.transform = "";
    };
  }, [reduced]);

  return (
    <section id="experiencia" aria-labelledby="experiencia-titulo" className="relative scroll-mt-16 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="experiencia-titulo" className="font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
            {ui.experienceTitle}
          </h2>
          <p className="mt-5 text-muted">
            {education.degree} · {education.school} · {education.period}
          </p>
          <a
            href={ui.cvFile}
            download
            className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-medium text-white shadow-[0_14px_34px_-14px_var(--accent)] transition-shadow hover:shadow-[0_18px_44px_-12px_var(--accent)]"
          >
            <Download size={17} />
            {ui.downloadCvLong}
          </a>
        </div>

        <ol ref={list} className="relative pl-8">
          <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-border" />
          <span aria-hidden ref={line} className="absolute bottom-2 left-[5px] top-2 w-px origin-top bg-accent-2" />
          {experience.map((job, i) => (
            <li key={job.company} className="relative pb-12 last:pb-0">
              <span
                aria-hidden
                className={`absolute -left-8 top-1.5 size-[11px] rounded-full border-2 ${i === 0 ? "border-lime bg-lime" : "border-accent-2 bg-bg"}`}
              />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-xl font-semibold">
                  {job.role} · <span data-company className="text-accent-2">{job.company}</span>
                </h3>
                <p className="text-sm tabular-nums text-muted">{job.period}</p>
              </div>
              <p className="mt-1 text-sm text-muted">{job.place}</p>
              <ul className="mt-4 space-y-2 leading-relaxed">
                {job.highlights.map((h) => (
                  <li key={h} className="text-pretty">
                    {h}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-muted">{job.stack.join(" · ")}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
