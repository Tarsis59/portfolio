import type { ReactNode } from "react";

type Props = {
  id: string;
  title: string;
  lead?: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, title, lead, children, className = "" }: Props) {
  const headingId = `${id}-titulo`;
  return (
    <section id={id} aria-labelledby={headingId} className={`relative scroll-mt-20 py-24 sm:py-32 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2
          id={headingId}
          className="max-w-3xl text-balance font-display text-3xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl"
        >
          {title}
        </h2>
        {lead ? <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted">{lead}</p> : null}
        <div className="mt-12 sm:mt-16">{children}</div>
      </div>
    </section>
  );
}
