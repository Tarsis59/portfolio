"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { useMotionPrefs } from "@/components/providers/MotionProvider";

const ConstellationCanvas = dynamic(() => import("./ConstellationCanvas"), { ssr: false });

const noop = () => () => {};
function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function HeroVisual({ labels, alt }: { labels: string[]; alt: string }) {
  const { reduced } = useMotionPrefs();
  const webgl = useSyncExternalStore(noop, hasWebGL, () => false);
  const live = webgl && !reduced;

  return (
    <div className="absolute inset-0">
      {live ? (
        <ConstellationCanvas labels={labels} />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- static fallback poster, sized by CSS
        <img
          src="/hero-fallback.png"
          alt={alt}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-right-top opacity-90"
        />
      )}
    </div>
  );
}
