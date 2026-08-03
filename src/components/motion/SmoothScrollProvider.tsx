"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type Lenis from "lenis";

const LenisContext = createContext<Lenis | null>(null);

export function useLenis() {
  return useContext(LenisContext);
}

/**
 * Instantiates Lenis driven by the GSAP ticker (one shared frame loop with
 * ScrollTrigger). Not instantiated at all under prefers-reduced-motion —
 * the site then runs on native scroll.
 */
export default function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let instance: Lenis | null = null;
    let tickerFn: ((time: number) => void) | null = null;
    let cancelled = false;

    Promise.all([import("lenis"), import("@/lib/gsap")]).then(
      ([{ default: LenisCtor }, { gsap, ScrollTrigger }]) => {
        if (cancelled) return;

        instance = new LenisCtor({ autoRaf: false, lerp: 0.1, anchors: true });
        instance.on("scroll", ScrollTrigger.update);
        tickerFn = (time: number) => instance!.raf(time * 1000);
        gsap.ticker.add(tickerFn);
        gsap.ticker.lagSmoothing(0);

        // Font metric shifts move every ScrollTrigger start/end — recompute once settled.
        document.fonts.ready.then(() => ScrollTrigger.refresh());

        // Land on the deep-linked section after Lenis takes over scrolling.
        if (location.hash) {
          instance.scrollTo(location.hash, { immediate: true });
        }

        setLenis(instance);
      },
    );

    return () => {
      cancelled = true;
      if (instance) {
        import("@/lib/gsap").then(({ gsap }) => {
          if (tickerFn) gsap.ticker.remove(tickerFn);
        });
        instance.destroy();
      }
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
