"use client";

import { NAV_ITEMS, PROFILE } from "@/data";
import { cn } from "@/lib/utils";
import { useActiveSection } from "./ActiveSectionProvider";
import { useNavScroll } from "@/components/motion/useNavScroll";

/** Desktop file-directory nav. Hidden below lg (MobileNav takes over). */
export default function SidebarNav() {
  const { activeId } = useActiveSection();
  const navScroll = useNavScroll();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 flex-col border-r border-obsidian-700 bg-obsidian-900/80 backdrop-blur lg:flex">
      <div className="border-b border-obsidian-700 px-6 py-6">
        <p className="font-mono text-sm font-bold text-matrix-500 glow-text">~/shishir-dwivedi</p>
        <p className="mt-1 font-mono text-xs text-term-muted">[ AI/ML ENGINEER ]</p>
        <p className="mt-3 flex items-center gap-2 font-mono text-[11px] text-term-muted">
          <span className="relative flex h-2 w-2">
            <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-matrix-500" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-matrix-500" />
          </span>
          SYSTEM ONLINE
        </p>
      </div>

      <nav aria-label="Section navigation" className="flex-1 overflow-y-auto px-4 py-6">
        <p aria-hidden="true" className="px-2 pb-3 font-mono text-xs text-term-faint">
          $ ls -la ./portfolio
        </p>
        <ul className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = item.id === activeId;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-label={item.id}
                  aria-current={active ? "true" : undefined}
                  onClick={(e) => navScroll(e, item.id)}
                  className={cn(
                    "flex items-center gap-2 border-l-2 px-3 py-2 font-mono text-sm transition-colors duration-150",
                    "focus-visible:outline-none focus-visible:glow-border rounded-r-sm",
                    active
                      ? "border-matrix-500 text-matrix-500 glow-text bg-obsidian-800/70"
                      : "border-transparent text-term-muted hover:bg-obsidian-800 hover:text-matrix-300",
                  )}
                >
                  <span aria-hidden="true" className="text-term-faint">
                    {item.index}
                  </span>
                  <span aria-hidden="true">{item.label}</span>
                  {active && (
                    <span aria-hidden="true" className="cursor-blink ml-1 text-matrix-500">
                      █
                    </span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="flex items-center gap-4 border-t border-obsidian-700 px-6 py-5">
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-term-muted transition-colors hover:text-matrix-500 focus-visible:outline-none focus-visible:glow-border rounded-sm"
        >
          [github]
        </a>
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-term-muted transition-colors hover:text-neon-cyan focus-visible:outline-none focus-visible:glow-border rounded-sm"
        >
          [linkedin]
        </a>
        <span className="ml-auto font-mono text-[10px] text-term-faint">v2.0.0</span>
      </div>
    </aside>
  );
}
