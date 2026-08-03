import { MARQUEE_SKILLS, SKILL_GROUPS } from "@/data";
import SectionHeading from "@/components/ui/SectionHeading";
import VelocityMarquee from "@/components/motion/VelocityMarquee";
import Reveal from "@/components/motion/Reveal";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      data-nav-section
      aria-labelledby="skills-heading"
      className="relative scroll-mt-24 py-28"
    >
      <div className="px-6 lg:px-16">
        <SectionHeading index="02" file="./skills.log" title="Technical Arsenal" headingId="skills-heading" />
      </div>

      <div className="space-y-4 border-y border-obsidian-700 bg-obsidian-900/40 py-8" aria-label="Core technologies">
        <VelocityMarquee items={MARQUEE_SKILLS} direction={-1} />
        <VelocityMarquee items={[...MARQUEE_SKILLS].reverse()} direction={1} className="opacity-70" />
      </div>

      <Reveal stagger className="mt-16 grid gap-6 px-6 md:grid-cols-2 xl:grid-cols-3 lg:px-16">
        {SKILL_GROUPS.map((group) => (
          <div key={group.label} className="rounded-lg border border-obsidian-700 bg-obsidian-900/60 p-5">
            <h3 className="font-mono text-xs tracking-widest text-matrix-600 uppercase">
              <span aria-hidden="true">## </span>
              {group.label}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-sm border border-obsidian-600 px-2 py-1 font-mono text-xs text-term-text"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
