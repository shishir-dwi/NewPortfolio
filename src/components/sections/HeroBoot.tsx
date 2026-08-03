"use client";

import { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/data";
import TerminalWindow from "@/components/ui/TerminalWindow";
import DataGrid from "@/components/backgrounds/DataGrid";
import { gsap, useGSAP } from "@/lib/gsap";

const BOOT_LINES = [
  "[ OK ] mounting /dev/portfolio",
  "[ OK ] loading cuda drivers (12.4)",
  "[ OK ] attaching vector store · pinecone",
  "[ OK ] spawning agents · langgraph runtime",
  "[ OK ] guardrails online",
];

const PROMPT_CMD = "cat profile.md";

type BootPhase = "booting" | "prompt";

/**
 * Full-screen boot-sequence terminal. A time-based timeline types the boot log
 * and prompt; an independent scroll-scrubbed timeline shrinks and docks the
 * terminal while the data grid tilts in behind. Scrolling mid-boot fast-forwards
 * the boot; click/keypress skips it; repeat visitors skip via sessionStorage.
 */
export default function HeroBoot() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const bootLogRef = useRef<HTMLDivElement>(null);
  const cmdRef = useRef<HTMLSpanElement>(null);
  const bootTlRef = useRef<gsap.core.Timeline | null>(null);
  const [phase, setPhase] = useState<BootPhase>("booting");

  // Skip paths: any click/keypress finishes the boot instantly.
  useEffect(() => {
    if (phase !== "booting") return;
    const skip = () => bootTlRef.current?.progress(1);
    window.addEventListener("keydown", skip);
    window.addEventListener("pointerdown", skip);
    return () => {
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, [phase]);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const booted = sessionStorage.getItem("booted") === "1";

      // --- Boot timeline (time-based, not scroll) ---
      if (reduced || booted) {
        if (cmdRef.current) cmdRef.current.textContent = PROMPT_CMD;
        setPhase("prompt");
      } else {
        const lines = bootLogRef.current?.children;
        const tl = gsap.timeline({
          onComplete: () => {
            sessionStorage.setItem("booted", "1");
            setPhase("prompt");
          },
        });
        if (lines) {
          tl.from(lines, { autoAlpha: 0, duration: 0.01, stagger: 0.28 });
        }
        tl.to(cmdRef.current, {
          duration: 0.9,
          text: PROMPT_CMD,
          ease: "none",
        } as gsap.TweenVars);
        bootTlRef.current = tl;
      }

      // --- Scroll-scrubbed dock (desktop, motion-safe only) ---
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "+=120%",
              pin: true,
              scrub: 0.8,
              anticipatePin: 1,
              onUpdate: (self) => {
                // Scrolling mid-boot fast-forwards the typing.
                if (self.progress > 0.02) bootTlRef.current?.progress(1);
              },
            },
          })
          .to(
            frameRef.current,
            { scale: 0.42, yPercent: -8, ease: "power1.inOut", transformOrigin: "50% 20%" },
            0,
          )
          .fromTo(
            ".hero-grid",
            { autoAlpha: 0 },
            { autoAlpha: 1, ease: "power1.in" },
            0,
          )
          .fromTo(
            ".hero-tagline",
            { autoAlpha: 0, y: 60 },
            { autoAlpha: 1, y: 0, ease: "power2.out" },
            0.45,
          );
      });

      // Mobile / reduced motion: tagline simply visible, no pin.
      mm.add("(max-width: 1023px), (prefers-reduced-motion: reduce)", () => {
        gsap.set(".hero-tagline", { autoAlpha: 1 });
        gsap.set(".hero-grid", { autoAlpha: 0.5 });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="overview"
      data-nav-section
      aria-labelledby="overview-heading"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 py-24 lg:px-16"
    >
      <DataGrid className="hero-grid" />

      <div ref={frameRef} className="gpu relative z-10 mx-auto w-full max-w-3xl">
        <TerminalWindow title="sysadmin@ai-cluster: ~" bodyClassName="min-h-[22rem]">
          <div ref={bootLogRef} aria-hidden="true" className="space-y-1 text-term-muted">
            {BOOT_LINES.map((line) => (
              <p key={line}>
                <span className="text-matrix-600">{line.slice(0, 6)}</span>
                {line.slice(6)}
              </p>
            ))}
          </div>

          <p className="mt-4">
            <span className="text-matrix-500">sysadmin@ai-cluster</span>
            <span className="text-term-muted">:~$ </span>
            <span ref={cmdRef} aria-hidden="true" />
            {phase === "booting" && (
              <span aria-hidden="true" className="cursor-blink text-matrix-500">
                █
              </span>
            )}
            <span className="sr-only">{PROMPT_CMD}</span>
          </p>

          <div
            className={
              phase === "prompt" ? "mt-6 transition-opacity duration-500" : "mt-6 opacity-0"
            }
          >
            <h1 id="overview-heading" className="font-display text-3xl font-bold text-white md:text-4xl">
              {PROFILE.name}
            </h1>
            <p className="mt-1 font-mono text-sm text-matrix-500 glow-text">{PROFILE.title}</p>
            <p className="mt-1 font-mono text-xs text-term-muted">{PROFILE.location}</p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-term-text/90">
              {PROFILE.summary}
            </p>
            <p aria-hidden="true" className="mt-6 font-mono text-xs text-term-faint">
              -- scroll to continue --
            </p>
          </div>
        </TerminalWindow>
      </div>

      <div className="hero-tagline pointer-events-none absolute inset-x-0 bottom-10 z-0 text-center opacity-0">
        <p className="font-display text-2xl font-bold tracking-tight text-white/90 md:text-4xl">
          Production LLM systems, end to end.
        </p>
        <p className="mt-2 font-mono text-xs text-term-muted">
          agentic architectures · RAG pipelines · fine-tuned models
        </p>
      </div>
    </section>
  );
}
