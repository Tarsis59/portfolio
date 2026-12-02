import * as icons from "simple-icons";
import type { SiteContent } from "@/content";

type SimpleIcon = { path: string; title: string };
const iconFor = (slug?: string): SimpleIcon | undefined => {
  if (!slug) return undefined;
  const key = `si${slug.charAt(0).toUpperCase()}${slug.slice(1)}` as keyof typeof icons;
  const found = icons[key] as unknown;
  return found && typeof found === "object" && "path" in found ? (found as SimpleIcon) : undefined;
};

export function Stack({ content }: { content: SiteContent }) {
  const { stack, ui } = content;
  return (
    <section id="stack" aria-labelledby="stack-titulo" className="relative scroll-mt-16 border-y border-border/70 bg-bg-2/60 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id="stack-titulo" className="font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
          {ui.stackTitle}
        </h2>
        <div className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((group) => (
            <div key={group.area}>
              <h3 className="border-b border-border/70 pb-3 font-display text-lg font-semibold">{group.area}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const icon = iconFor(item.icon);
                  return (
                    <li
                      key={item.name}
                      className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-sm transition-colors hover:border-accent-2"
                    >
                      {icon ? (
                        <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-muted">
                          <path d={icon.path} />
                        </svg>
                      ) : null}
                      {item.name}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
