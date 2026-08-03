import HeroBoot from "@/components/sections/HeroBoot";
import SkillsSection from "@/components/sections/SkillsSection";
import ExperienceTimeline from "@/components/sections/ExperienceTimeline";
import ProjectsRail from "@/components/sections/ProjectsRail";
import PublicationsRail from "@/components/sections/PublicationsRail";
import FooterPrompt from "@/components/sections/FooterPrompt";
import ScrollSpy from "@/components/motion/ScrollSpy";

export default function Home() {
  return (
    <>
      <ScrollSpy />
      <HeroBoot />
      <SkillsSection />
      <ExperienceTimeline />
      <ProjectsRail />
      <PublicationsRail />
      <FooterPrompt />
    </>
  );
}
