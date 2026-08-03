import { PROJECTS } from "@/data";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";
import HorizontalSection from "@/components/motion/HorizontalSection";

export default function ProjectsRail() {
  return (
    <div id="projects" data-nav-section className="scroll-mt-24">
      <HorizontalSection
        count={PROJECTS.length}
        className="py-28 lg:py-0"
        header={
          <div className="px-6 lg:px-16">
            <SectionHeading
              index="04"
              file="./projects.yml"
              title="Selected Systems"
              headingId="projects-heading"
            />
          </div>
        }
      >
        {PROJECTS.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            className="w-[19rem] shrink-0 snap-center md:w-[24rem]"
          />
        ))}
      </HorizontalSection>
    </div>
  );
}
