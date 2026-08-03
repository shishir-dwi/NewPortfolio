"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { gsap, useGSAP } from "@/lib/gsap";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Stagger direct children instead of revealing the wrapper as one block */
  stagger?: boolean;
}

/** Subtle rise-and-fade on scroll entry. No-op under prefers-reduced-motion. */
export default function Reveal({ children, className, stagger = false }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = stagger ? Array.from(ref.current?.children ?? []) : ref.current;
        gsap.from(targets, {
          y: 24,
          autoAlpha: 0,
          duration: 0.6,
          ease: "power2.out",
          stagger: stagger ? 0.1 : 0,
          scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
