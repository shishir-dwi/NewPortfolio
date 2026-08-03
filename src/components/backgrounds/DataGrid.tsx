import { cn } from "@/lib/utils";

/**
 * 3D-styled data-grid backdrop: a perspective-tilted plane of matrix-green
 * grid lines with a slow CSS drift. Pure CSS — zero JS per frame.
 */
export default function DataGrid({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      style={{ perspective: "900px" }}
    >
      <div
        className="data-grid-plane absolute -inset-x-1/4 top-1/3 h-[120%]"
        style={{
          transform: "rotateX(60deg)",
          transformOrigin: "50% 0%",
          backgroundImage:
            "linear-gradient(to right, rgb(0 255 65 / 0.12) 1px, transparent 1px)," +
            "linear-gradient(to bottom, rgb(0 255 65 / 0.12) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "linear-gradient(to bottom, transparent, black 18%, black 72%, transparent)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 60%, rgb(0 255 65 / 0.07), transparent 65%)",
        }}
      />
    </div>
  );
}
