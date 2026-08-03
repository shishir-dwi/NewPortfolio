"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

interface VelocityMarqueeProps {
  items: readonly string[];
  /** -1 scrolls left, 1 scrolls right */
  direction?: -1 | 1;
  className?: string;
}

/**
 * Infinite marquee row; scroll velocity temporarily accelerates it, decaying
 * back to cruise speed. Fully static under prefers-reduced-motion.
 */
export default function VelocityMarquee({ items, direction = -1, className }: VelocityMarqueeProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const base = gsap.fromTo(
          rowRef.current,
          { xPercent: direction === -1 ? 0 : -50 },
          { xPercent: direction === -1 ? -50 : 0, ease: "none", duration: 40, repeat: -1 },
        );

        ScrollTrigger.create({
          trigger: wrapRef.current,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => base.paused(!self.isActive),
          onUpdate: (self) => {
            const boost = Math.abs(gsap.utils.clamp(-4, 4, self.getVelocity() / 300));
            gsap.to(base, { timeScale: 1 + boost, duration: 0.4, overwrite: true });
          },
        });
      });
    },
    { scope: wrapRef },
  );

  const row = (hidden: boolean) => (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <span key={item} className="flex items-center whitespace-nowrap px-6 font-mono text-lg text-term-text md:text-2xl">
          <span aria-hidden="true" className="mr-6 text-matrix-700">
            ::
          </span>
          {item}
        </span>
      ))}
    </div>
  );

  return (
    <div ref={wrapRef} className={cn("overflow-hidden", className)}>
      <div ref={rowRef} className="gpu flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
