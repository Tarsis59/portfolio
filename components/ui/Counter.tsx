"use client";

import { useEffect, useRef } from "react";

/** Renders the final text immediately (SSR, no layout shift) and, once visible,
 * counts the first number in it up from zero. Reduced motion keeps the final text. */
export function Counter({ to, className = "" }: { to: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const match = to.match(/(\d[\d.,]*)/);
    if (!match || match.index === undefined) return;
    const raw = match[1];
    const sep = raw.includes(".") && raw.length > 3 ? "." : raw.includes(",") ? "," : "";
    const target = Number(raw.replace(/[.,]/g, ""));
    const before = to.slice(0, match.index);
    const after = to.slice(match.index + raw.length);
    const fmt = (n: number) => (sep ? n.toLocaleString("en-US").replace(/,/g, sep) : String(n));

    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const duration = 1400;
        const step = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 4);
          el.textContent = `${before}${fmt(Math.round(target * eased))}${after}`;
          if (p < 1) raf = requestAnimationFrame(step);
          else el.textContent = to;
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = to;
    };
  }, [to]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {to}
    </span>
  );
}
