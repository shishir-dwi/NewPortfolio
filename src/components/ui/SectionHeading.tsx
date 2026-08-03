import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index: string;
  file: string;
  title: string;
  headingId: string;
  className?: string;
}

/**
 * Section header: `$ cat ./file` eyebrow, display-font title, and a huge
 * decorative index number floating behind (the nav's directory-listing order).
 */
export default function SectionHeading({ index, file, title, headingId, className }: SectionHeadingProps) {
  return (
    <div className={cn("relative mb-14", className)}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -left-2 select-none font-display text-[10rem] leading-none font-bold text-matrix-900/60 md:text-[13rem]"
      >
        {index}
      </span>
      <p className="relative font-mono text-sm text-term-muted">
        <span aria-hidden="true" className="text-matrix-600">
          ${" "}
        </span>
        cat {file}
      </p>
      <h2 id={headingId} className="relative mt-2 font-display text-4xl font-bold tracking-tight text-white md:text-6xl">
        {title}
      </h2>
    </div>
  );
}
