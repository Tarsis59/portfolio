"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type MotionPrefs = { reduced: boolean; lenis: Lenis | null };
const MotionContext = createContext<MotionPrefs>({ reduced: true, lenis: null });

export const useMotionPrefs = () => useContext(MotionContext);

const QUERY = "(prefers-reduced-motion: reduce)";

export function MotionProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<MotionPrefs>({ reduced: true, lenis: null });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mq = window.matchMedia(QUERY);
    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    const start = () => {
      if (mq.matches) {
        setPrefs({ reduced: true, lenis: null });
        return;
      }
      // Touch devices keep native scrolling: smoother and cheaper than a JS scroller.
      if (window.matchMedia("(pointer: coarse)").matches) {
        setPrefs({ reduced: false, lenis: null });
        return;
      }
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: { offset: -72 } });
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setPrefs({ reduced: false, lenis });
    };
    const stop = () => {
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
      tick = null;
    };

    start();
    const onChange = () => {
      stop();
      start();
      ScrollTrigger.refresh();
    };
    mq.addEventListener("change", onChange);
    return () => {
      mq.removeEventListener("change", onChange);
      stop();
    };
  }, []);

  return <MotionContext.Provider value={prefs}>{children}</MotionContext.Provider>;
}
