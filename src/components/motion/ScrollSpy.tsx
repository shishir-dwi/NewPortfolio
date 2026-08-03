"use client";

import { useEffect } from "react";
import type { SectionId } from "@/data";
import { useActiveSection } from "@/components/nav/ActiveSectionProvider";

/**
 * Drives the nav's active state from scroll position. Uses ScrollTrigger
 * rather than IntersectionObserver so pinned sections (whose pin-spacers
 * distort raw geometry) report correctly.
 */
export default function ScrollSpy() {
  const { setActiveId } = useActiveSection();

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;

    import("@/lib/gsap").then(({ ScrollTrigger }) => {
      if (cancelled) return;
      const triggers = Array.from(
        document.querySelectorAll<HTMLElement>("[data-nav-section]"),
      ).map((sec) =>
        ScrollTrigger.create({
          trigger: sec,
          start: "top center",
          end: "bottom center",
          onToggle: (self) => {
            if (self.isActive) setActiveId(sec.id as SectionId);
          },
        }),
      );
      cleanup = () => triggers.forEach((t) => t.kill());
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [setActiveId]);

  return null;
}
