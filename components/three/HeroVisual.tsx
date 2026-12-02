"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useMotionPrefs } from "@/components/providers/MotionProvider";

const ConstellationCanvas = dynamic(() => import("./ConstellationCanvas"), { ssr: false });

const noop = () => () => {};
// The live scene is reserved for capable desktops: phones and low-core devices get
// the static poster (performance budget from the spec's cut order).
function canRunScene() {
  try {
    if (!window.matchMedia("(min-width: 768px) and (pointer: fine)").matches) return false;
    if ((navigator.hardwareConcurrency ?? 8) < 4) return false;
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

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
      {/* eslint-disable-next-line @next/next/no-img-element -- static poster, sized by CSS */}
      <img
        src="/hero-fallback.png"
        alt={live ? "" : alt}
        aria-hidden={live || undefined}
        fetchPriority="high"
        className={`absolute inset-0 h-full w-full object-cover object-right-top transition-opacity duration-700 ${live ? "opacity-0" : "opacity-90"}`}
      />
      {live ? <ConstellationCanvas labels={labels} /> : null}
    </div>
  );
}
