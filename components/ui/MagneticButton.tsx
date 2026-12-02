"use client";

import { useRef, type ReactNode, type PointerEvent } from "react";
import { useMotionPrefs } from "@/components/providers/MotionProvider";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "quiet";
  external?: boolean;
  className?: string;
};

const styles = {
  primary:
    "bg-accent text-white shadow-[0_14px_34px_-14px_var(--accent)] hover:shadow-[0_18px_44px_-12px_var(--accent)]",
  ghost: "border border-border bg-bg/40 text-text backdrop-blur hover:border-accent-2",
  quiet: "text-muted hover:text-text",
};

export function MagneticButton({ href, children, variant = "primary", external, className = "" }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const { reduced } = useMotionPrefs();

  const move = (e: PointerEvent<HTMLAnchorElement>) => {
    if (reduced || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.18;
    const y = (e.clientY - r.top - r.height / 2) * 0.28;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <a
      ref={ref}
      href={href}
      onPointerMove={move}
      onPointerLeave={leave}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 text-[0.95rem] font-medium transition-[transform,box-shadow,border-color,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
