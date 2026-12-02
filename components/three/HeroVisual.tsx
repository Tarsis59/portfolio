"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useMotionPrefs } from "@/components/providers/MotionProvider";
import { canRunScene } from "./scene-support";

const ConstellationCanvas = dynamic(() => import("./ConstellationCanvas"), { ssr: false });

const noop = () => () => {};

export function HeroVisual({ labels, alt }: { labels: string[]; alt: string }) {
  const { reduced } = useMotionPrefs();
  const capable = useSyncExternalStore(noop, canRunScene, () => false);
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    if (!capable || reduced) return;
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setIdle(true), { timeout: 1500 });
      return () => window.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(() => setIdle(true), 600);
    return () => window.clearTimeout(t);
  }, [capable, reduced]);

  const live = capable && !reduced && idle;

  return (
    <div className="absolute inset-0">
      <picture>
        <source media="(max-width: 767px)" srcSet="/hero-fallback-mobile.png" />
        <img
          src="/hero-fallback.png"
          alt={live ? "" : alt}
          aria-hidden={live || undefined}
          fetchPriority="high"
          className={`absolute inset-0 size-full object-cover object-top transition-opacity duration-700 md:object-right-top ${live ? "opacity-0" : "opacity-90"}`}
        />
      </picture>
      {live ? <ConstellationCanvas labels={labels} /> : null}
    </div>
  );
}
