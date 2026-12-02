import type { CaseStep } from "@/content";

/** A flow of steps joined by wires. Step i is lit once progress reaches i/steps. */
export function CaseDiagram({ steps, progress }: { steps: CaseStep[]; progress: number }) {
  const n = steps.length;
  return (
    <ol className="relative grid gap-3 lg:grid-flow-col lg:auto-cols-fr lg:gap-0">
      {steps.map((step, i) => {
        const visible = progress >= i / n - 0.001;
        const wireOn = progress >= (i + 1) / n - 0.001;
        return (
          <li
            key={step.id}
            data-step
            data-visible={String(visible)}
            className="relative flex items-stretch lg:flex-col"
          >
            <div
              className={`relative z-10 flex-1 rounded-xl border px-4 py-3.5 transition-[opacity,transform,border-color,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:mr-6 ${
                visible
                  ? "translate-y-0 border-accent/60 bg-surface-strong opacity-100"
                  : "translate-y-2 border-border bg-surface opacity-35"
              }`}
            >
              <span
                aria-hidden
                className={`mb-2 block size-2 rounded-full transition-colors duration-500 ${visible ? "bg-lime shadow-[0_0_12px_var(--lime)]" : "bg-border"}`}
              />
              <p className="font-display text-sm font-semibold">{step.label}</p>
              <p className="mt-1 text-sm leading-snug text-muted">{step.detail}</p>
            </div>
            {i < n - 1 ? (
              <span
                aria-hidden
                className="absolute right-0 top-1/2 hidden h-px w-6 -translate-y-1/2 overflow-hidden bg-border lg:block"
              >
                <span
                  className={`block h-full bg-accent-2 transition-transform duration-700 ease-out ${wireOn ? "translate-x-0" : "-translate-x-full"}`}
                />
              </span>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
