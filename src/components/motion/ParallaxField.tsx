"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Wraps decorative background layers. Children carrying `data-speed`
 * (0–1: slower than scroll) drift at different rates for depth-of-field.
 * Static below lg and under prefers-reduced-motion.
 */
export default function ParallaxField({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const scope = ref.current!;
        gsap.utils.toArray<HTMLElement>("[data-speed]", scope).forEach((el) => {
          const speed = parseFloat(el.dataset.speed ?? "1");
          gsap.fromTo(
            el,
            { y: 0 },
            {
              y: () => (1 - speed) * scope.offsetHeight,
              ease: "none",
              scrollTrigger: {
                trigger: scope,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {children}
    </div>
  );
}
