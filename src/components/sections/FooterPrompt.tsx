"use client";

import { useRef } from "react";
import { PROFILE } from "@/data";
import GlowLink from "@/components/ui/GlowLink";
import ParallaxField from "@/components/motion/ParallaxField";
import { gsap, useGSAP } from "@/lib/gsap";

const CONTACT_LINKS = [
  { label: "email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { label: "phone", value: PROFILE.phone, href: PROFILE.telHref },
  { label: "linkedin", value: "linkedin.com/in/shishir-dwi", href: PROFILE.linkedin },
  { label: "github", value: "github.com/shishir-dwi", href: PROFILE.github },
];

export default function FooterPrompt() {
  const sectionRef = useRef<HTMLElement>(null);
  const cmdRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              once: true,
            },
          })
          .to(cmdRef.current, { duration: 1, text: "contact --init", ease: "none" } as gsap.TweenVars)
          .from(".contact-link-row", { autoAlpha: 0, y: 12, stagger: 0.12, duration: 0.4 });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (cmdRef.current) cmdRef.current.textContent = "contact --init";
      });
    },
    { scope: sectionRef },
  );

  return (
    <footer
      ref={sectionRef}
      id="contact"
      data-nav-section
      aria-labelledby="contact-heading"
      className="relative scroll-mt-24 overflow-hidden border-t border-obsidian-700 px-6 pt-28 pb-16 lg:px-16"
    >
      <ParallaxField>
        <span data-speed="0.8" className="absolute top-16 left-[8%] font-mono text-7xl text-matrix-900/50 select-none">
          {"{"}
        </span>
        <span data-speed="0.65" className="absolute top-40 right-[12%] font-mono text-8xl text-matrix-900/40 select-none">
          {"}"}
        </span>
        <pre
          data-speed="0.75"
          className="absolute bottom-24 left-[20%] font-mono text-[11px] leading-relaxed text-matrix-900/60 select-none"
        >
          {`async def contact(channel: str) -> Response:\n    return await send(channel, priority="high")`}
        </pre>
      </ParallaxField>

      <div className="relative">
        <h2 id="contact-heading" className="sr-only">
          Contact
        </h2>
        <p className="font-display text-4xl font-bold tracking-tight text-white md:text-7xl">
          <span className="text-term-muted">Enter command:</span>
          <br />
          <span aria-hidden="true" className="text-matrix-500 glow-text">
            <span ref={cmdRef} />
            <span className="cursor-blink">█</span>
          </span>
          <span className="sr-only">contact --init</span>
        </p>

        <ul className="mt-14 max-w-xl space-y-4 font-mono text-sm md:text-base">
          {CONTACT_LINKS.map((link) => (
            <li key={link.label} className="contact-link-row flex flex-wrap items-baseline gap-x-3">
              <span aria-hidden="true" className="text-term-faint">
                --&gt;
              </span>
              <span className="w-20 text-term-muted">{link.label}:</span>
              <GlowLink
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="text-base md:text-lg"
              >
                {link.value}
              </GlowLink>
            </li>
          ))}
        </ul>

        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-obsidian-700 pt-6 font-mono text-[11px] text-term-faint">
          <p>
            {PROFILE.name} · {PROFILE.location}
          </p>
          <p aria-hidden="true">process exited with code 0 · © {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  );
}
