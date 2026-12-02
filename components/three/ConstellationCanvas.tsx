"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Constellation from "./Constellation";

export default function ConstellationCanvas({ labels }: { labels: string[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom top",
      onUpdate: (self) => {
        progress.current = self.progress;
      },
    });
    return () => {
      io.disconnect();
      st.kill();
    };
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden>
      <Canvas
        dpr={[1, 1.75]}
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 0, 7], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[4, 3, 4]} intensity={30} color="#7dd3fc" />
        <Constellation scrollProgress={progress} labelRefs={labelRefs} />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {labels.map((label, i) => (
          <span
            key={label}
            ref={(el) => {
              labelRefs.current[i] = el;
            }}
            style={{ opacity: 0 }}
            className="absolute left-0 top-0 select-none whitespace-nowrap rounded-full border border-border bg-bg/75 px-2.5 py-1 font-display text-[11px] font-medium tracking-wide text-text backdrop-blur-sm transition-opacity duration-500 sm:text-xs"
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
