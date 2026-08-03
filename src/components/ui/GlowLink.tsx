import { cn } from "@/lib/utils";

interface GlowLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  cyan?: boolean;
}

export default function GlowLink({ cyan = false, className, children, ...props }: GlowLinkProps) {
  return (
    <a
      {...props}
      className={cn(
        "font-mono transition-colors duration-200 focus-visible:outline-none focus-visible:glow-border rounded-sm",
        cyan
          ? "text-neon-cyan hover:glow-text-cyan"
          : "text-matrix-500 hover:text-matrix-300 hover:glow-text",
        className,
      )}
    >
      {children}
    </a>
  );
}
