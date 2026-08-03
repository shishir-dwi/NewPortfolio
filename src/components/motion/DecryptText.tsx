"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

interface DecryptTextProps {
  children: string;
  as?: "h2" | "h3" | "p" | "span";
  className?: string;
  duration?: number;
}

/**
 * Scramble/decrypt-on-scroll text. SSR renders the real text (SEO and
 * hydration safe); characters cycle and settle once when it enters the
 * viewport. Plain text under prefers-reduced-motion.
 */
export default function DecryptText({
  children,
  as = "span",
  className,
  duration = 1.1,
}: DecryptTextProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(ref.current, {
          duration,
          scrambleText: {
            text: children,
            chars: "01<>[]{}$#_",
            speed: 0.4,
            tweenLength: false,
          },
          scrollTrigger: {
            trigger: ref.current,
            start: "top 80%",
            once: true,
          },
        } as gsap.TweenVars);
      });
    },
    { scope: ref },
  );

  const Tag = as;
  return (
    <Tag className={className}>
      <span ref={ref}>{children}</span>
    </Tag>
  );
}
