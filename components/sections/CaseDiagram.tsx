import type { CSSProperties } from "react";
import type { CaseStep } from "@/content";

/**
 * Steps as stations on one continuous wire. Step i lights once progress reaches i/steps,
 * and the wire fills up to the last lit station (vertical on small screens, horizontal on lg).
 */
export function CaseDiagram({ steps, progress }: { steps: CaseStep[]; progress: number }) {
  const n = steps.length;
  const lit = steps.filter((_, i) => progress >= i / n - 0.001).length;
  const fill = progress >= 1 ? 1 : Math.max(0, (lit - 0.5) / n);

  return (
    <div className="relative">
      <span
        aria-hidden
        className="absolute bottom-2 left-[5px] top-2 w-px bg-border lg:bottom-auto lg:left-0 lg:right-0 lg:top-[5px] lg:h-px lg:w-auto"
      >
        <span
          className="wire-fill absolute left-0 top-0 block bg-accent-2 transition-[height,width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ "--fill": fill } as CSSProperties}
        />
      </span>
      <ol className="relative grid gap-6 pl-8 lg:grid-flow-col lg:auto-cols-fr lg:gap-6 lg:pl-0 lg:pt-9">
        {steps.map((step, i) => {
          const visible = i < lit;
          return (
            <li key={step.id} data-step data-visible={String(visible)} className="relative">
              <span
                aria-hidden
                className={`absolute -left-8 top-1 block size-[11px] rounded-full border-2 transition-[background-color,border-color,box-shadow] duration-500 lg:-top-9 lg:left-0 ${
                  visible ? "border-lime bg-lime shadow-[0_0_14px_var(--lime)]" : "border-border bg-bg"
                }`}
              />
              <div
                className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  visible ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-35"
                }`}
              >
                <p className="font-display text-[0.95rem] font-semibold">{step.label}</p>
                <p className="mt-1 text-sm leading-snug text-muted">{step.detail}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
