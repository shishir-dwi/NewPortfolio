import { PUBLICATIONS } from "@/data";
import SectionHeading from "@/components/ui/SectionHeading";
import CommandAccordion from "@/components/ui/CommandAccordion";
import Reveal from "@/components/motion/Reveal";

export default function PublicationsRail() {
  return (
    <section
      id="publications"
      data-nav-section
      aria-labelledby="publications-heading"
      className="relative scroll-mt-24 px-6 py-28 lg:px-16"
    >
      <SectionHeading
        index="05"
        file="./publications.bib"
        title="Research & Publications"
        headingId="publications-heading"
      />

      <Reveal stagger className="max-w-3xl space-y-4">
        {PUBLICATIONS.map((pub, i) => (
          <CommandAccordion
            key={pub.id}
            command={`cat ${pub.id}.bib`}
            label={pub.title}
            defaultOpen={i === 0}
          >
            <h3 className="font-display text-xl font-bold text-white">{pub.title}</h3>
            <p className="mt-1 font-mono text-xs text-matrix-600">
              {pub.venue} · {pub.year}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-term-text/90">{pub.summary}</p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Topics">
              {pub.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-sm border border-obsidian-600 px-2 py-0.5 font-mono text-[11px] text-term-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </CommandAccordion>
        ))}
      </Reveal>

      <p className="mt-10 font-mono text-xs text-term-muted">
        <span aria-hidden="true" className="text-matrix-600">
          ${" "}
        </span>
        research focus: LLM optimization (LoRA/QLoRA, quantization, paged attention) · human-AI
        interaction
      </p>
    </section>
  );
}
