interface MetricBarProps {
  label: string;
  /** 0–100 fill of the ASCII gauge */
  percent: number;
  /** Display value, e.g. "+53%" or "−35%" */
  value: string;
}

const SLOTS = 10;

/** ASCII stat gauge: `[███████░░░] +53%` — the terminal answer to a bar chart. */
export default function MetricBar({ label, percent, value }: MetricBarProps) {
  const filled = Math.round(Math.min(Math.max(percent, 0), 100) / (100 / SLOTS));
  return (
    <div className="flex items-center gap-3 font-mono text-xs">
      <span className="text-term-muted">{label}</span>
      <span aria-hidden="true" className="tracking-tighter text-matrix-600">
        [{"█".repeat(filled)}
        <span className="text-obsidian-600">{"░".repeat(SLOTS - filled)}</span>]
      </span>
      <span className="font-bold text-matrix-500">{value}</span>
    </div>
  );
}
