"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { gsap, useGSAP } from "@/lib/gsap";

interface HorizontalSectionProps {
  children: React.ReactNode;
  /** Number of cards, for snap math */
  count: number;
  snap?: boolean;
  className?: string;
  /** Rendered above the track (heading etc.), inside the pinned viewport */
  header?: React.ReactNode;
}

/**
 * Desktop: pins the section and translates vertical scroll into horizontal
 * track movement, with a `NN / NN` progress readout driven by a CSS var.
 * Mobile / reduced motion: native swipeable overflow-x track with snap points.
 */
export default function HorizontalSection({
  children,
  count,
  snap = false,
  className,
  header,
}: HorizontalSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const currentRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const section = sectionRef.current!;
        const track = trackRef.current!;
        const getDist = () => track.scrollWidth - section.clientWidth;

        gsap.to(track, {
          x: () => -getDist(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 1,
            end: () => "+=" + getDist(),
            invalidateOnRefresh: true,
            anticipatePin: 1,
            snap: snap
              ? { snapTo: 1 / (count - 1), duration: 0.3, ease: "power1.inOut" }
              : undefined,
            onUpdate: (self) => {
              section.style.setProperty("--p", String(self.progress));
              if (currentRef.current) {
                const n = Math.round(self.progress * (count - 1)) + 1;
                currentRef.current.textContent = String(n).padStart(2, "0");
              }
            },
          },
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className={cn("relative lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden", className)}
      style={{ "--p": 0 } as React.CSSProperties}
    >
      {header}

      <div className="overflow-x-auto pb-4 lg:overflow-visible lg:pb-0 snap-x snap-mandatory lg:snap-none">
        <div ref={trackRef} className="gpu flex w-max gap-6 px-6 lg:gap-8 lg:px-16">
          {children}
        </div>
      </div>

      <div className="mt-6 hidden items-center gap-4 px-16 font-mono text-xs text-term-muted lg:flex">
        <span>
          <span ref={currentRef} className="text-matrix-500">
            01
          </span>{" "}
          / {String(count).padStart(2, "0")}
        </span>
        <div className="h-px w-48 bg-obsidian-600" aria-hidden="true">
          <div
            className="h-px bg-matrix-500 shadow-[0_0_6px_rgb(0_255_65/0.6)]"
            style={{ width: "calc(var(--p) * 100%)" }}
          />
        </div>
        <span aria-hidden="true" className="text-term-faint">
          -- scroll --
        </span>
      </div>
    </section>
  );
}
