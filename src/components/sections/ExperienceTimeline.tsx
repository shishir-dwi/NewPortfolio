"use client";

import { useRef } from "react";
import { EXPERIENCE, EDUCATION } from "@/data";
import SectionHeading from "@/components/ui/SectionHeading";
import MetricBar from "@/components/ui/MetricBar";
import DecryptText from "@/components/motion/DecryptText";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Metrics pulled from the resume bullets, rendered as ASCII gauges per role. */
const ROLE_METRICS: Record<string, { label: string; percent: number; value: string }[]> = {
  "acadally-senior": [{ label: "inference_cost", percent: 35, value: "−35%" }],
  "acadally-ai": [
    { label: "model_accuracy", percent: 37, value: "+37%" },
    { label: "team_productivity", percent: 53, value: "+53%" },
  ],
  avis: [{ label: "query_latency", percent: 40, value: "−40%" }],
  "times-internet": [{ label: "clf_accuracy", percent: 24, value: "+24%" }],
};

export default function ExperienceTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Timeline line draws with scroll.
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              end: "bottom 70%",
              scrub: true,
            },
          },
        );
      });

      // Focus highlight per entry — class toggle, CSS does the transition.
      // Also active under reduced motion (opacity-only, instant via media query).
      gsap.utils.toArray<HTMLElement>("[data-role-entry]").forEach((entry) => {
        ScrollTrigger.create({
          trigger: entry,
          start: "top 60%",
          end: "bottom 40%",
          onToggle: (self) => entry.classList.toggle("is-focused", self.isActive),
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="experience"
      data-nav-section
      aria-labelledby="experience-heading"
      className="relative scroll-mt-24 px-6 py-28 lg:px-16"
    >
      <SectionHeading
        index="03"
        file="./experience_logs.txt"
        title="Experience Logs"
        headingId="experience-heading"
      />

      <div className="relative ml-2 md:ml-6">
        <div
          ref={lineRef}
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-0 w-0.5 bg-matrix-700 shadow-[0_0_8px_rgb(0_255_65/0.4)]"
        />

        <ol className="space-y-16">
          {EXPERIENCE.map((role) => (
            <li
              key={role.id}
              data-role-entry
              className="role-entry relative pl-8 transition-opacity duration-500 md:pl-12"
            >
              <span
                aria-hidden="true"
                className="role-node absolute top-2 -left-[5px] h-3 w-3 rounded-full border border-matrix-600 bg-obsidian-900 transition-all duration-500"
              />
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <DecryptText as="h3" className="font-display text-2xl font-bold text-white">
                  {`${role.role} @ ${role.company}`}
                </DecryptText>
                <span className="font-mono text-xs text-term-muted">{role.period}</span>
                {role.current && (
                  <span className="border border-amber-term/40 px-2 py-0.5 font-mono text-[10px] text-amber-term">
                    PRESENT
                  </span>
                )}
              </div>

              <ul className="mt-4 max-w-3xl space-y-2 text-sm leading-relaxed text-term-text/90">
                {role.highlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span aria-hidden="true" className="shrink-0 text-matrix-600">
                      ▸
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {ROLE_METRICS[role.id] && (
                <div className="mt-4 space-y-1.5">
                  {ROLE_METRICS[role.id].map((m) => (
                    <MetricBar key={m.label} {...m} />
                  ))}
                </div>
              )}

              {role.stack && (
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Stack">
                  {role.stack.map((s) => (
                    <li
                      key={s}
                      className="rounded-sm border border-obsidian-600 px-2 py-0.5 font-mono text-[11px] text-term-muted"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>

        <div className="relative mt-16 pl-8 md:pl-12">
          <span
            aria-hidden="true"
            className="absolute top-2 -left-[5px] h-3 w-3 rounded-full border border-neon-cyan-dim bg-obsidian-900"
          />
          <p className="font-mono text-xs tracking-widest text-term-muted uppercase">Education</p>
          <p className="mt-2 font-display text-lg font-bold text-white">{EDUCATION.degree}</p>
          <p className="font-mono text-sm text-term-muted">
            {EDUCATION.institution} · {EDUCATION.period}
          </p>
        </div>
      </div>
    </section>
  );
}
