"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";

interface CommandAccordionProps {
  /** Command shown on the toggle row, e.g. `cat dwivedi2024healpal.bib` */
  command: string;
  /** Accessible name for the row (the human-readable title) */
  label: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
}

/** Expanding command-line accordion: the toggle is a shell command; the panel is its output. */
export default function CommandAccordion({
  command,
  label,
  children,
  defaultOpen = false,
  className,
}: CommandAccordionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <div className={cn("rounded-lg border border-obsidian-700 bg-obsidian-900/80", className)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={label}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex w-full items-center gap-3 px-5 py-4 text-left font-mono text-sm",
          "rounded-lg focus-visible:outline-none focus-visible:glow-border",
          open ? "text-matrix-300" : "text-term-text hover:text-matrix-300",
        )}
      >
        <span aria-hidden="true" className="text-matrix-600">
          $
        </span>
        <span className="flex-1 break-all">{command}</span>
        <span aria-hidden="true" className="text-term-muted">
          {open ? "[-]" : "[+]"}
        </span>
      </button>
      <div
        id={panelId}
        role="region"
        aria-label={label}
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-out",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <div className="border-t border-obsidian-700 px-5 py-4">{children}</div>
        </div>
      </div>
    </div>
  );
}
