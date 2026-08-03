import type { Project } from "@/data";
import { cn } from "@/lib/utils";
import GlowLink from "./GlowLink";

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export default function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col rounded-lg border border-obsidian-700 bg-obsidian-900/80 p-6",
        "transition-colors duration-300 hover:border-matrix-700",
        className,
      )}
    >
      <div className="flex items-center justify-between font-mono text-xs">
        <span className="text-matrix-600">[{project.id}]</span>
        {project.kind === "work" ? (
          <span className="border border-amber-term/40 px-2 py-0.5 text-amber-term">
            PROPRIETARY // ACADALLY
          </span>
        ) : (
          project.link && (
            <GlowLink href={project.link} target="_blank" rel="noopener noreferrer">
              inspect source →
            </GlowLink>
          )
        )}
      </div>
      <h3 className="mt-4 font-display text-2xl font-bold text-white">{project.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-term-text/90">{project.description}</p>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-sm border border-obsidian-600 px-2 py-0.5 font-mono text-[11px] text-term-muted group-hover:border-matrix-900 group-hover:text-matrix-600 transition-colors duration-300"
          >
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
}
