import { cn } from "@/lib/utils";

interface TerminalWindowProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}

export default function TerminalWindow({
  title = "bash — 80×24",
  children,
  className,
  bodyClassName,
}: TerminalWindowProps) {
  return (
    <div className={cn("terminal-window", className)}>
      <div className="terminal-header">
        <span className="terminal-dot bg-[#ff5f56]" aria-hidden="true" />
        <span className="terminal-dot bg-[#ffbd2e]" aria-hidden="true" />
        <span className="terminal-dot bg-matrix-600" aria-hidden="true" />
        <span className="ml-3 font-mono text-xs text-term-muted">{title}</span>
      </div>
      <div className={cn("p-6 font-mono text-sm leading-relaxed", bodyClassName)}>{children}</div>
    </div>
  );
}
