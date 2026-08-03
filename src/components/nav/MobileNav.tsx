"use client";

import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS } from "@/data";
import { cn } from "@/lib/utils";
import { useActiveSection } from "./ActiveSectionProvider";
import { useNavScroll } from "@/components/motion/useNavScroll";

/** Mobile top bar + full-screen terminal-style nav overlay. Hidden at lg and up. */
export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const { activeId } = useActiveSection();
  const navScroll = useNavScroll();
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const dialog = dialogRef.current;
    const focusables = dialog?.querySelectorAll<HTMLElement>("a[href], button");
    focusables?.[0]?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (e.key === "Tab" && focusables && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-40 flex h-12 items-center justify-between border-b border-obsidian-700 bg-obsidian-900/90 px-4 backdrop-blur lg:hidden">
        <span className="font-mono text-sm font-bold text-matrix-500">~/shishir</span>
        <button
          ref={triggerRef}
          type="button"
          aria-expanded={open}
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
          className="font-mono text-sm text-term-text focus-visible:outline-none focus-visible:glow-border rounded-sm px-1"
        >
          [ MENU ]
        </button>
      </div>

      {open && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Section navigation"
          className="fixed inset-0 z-50 flex flex-col bg-void/98 px-6 py-6 lg:hidden"
        >
          <div className="flex items-center justify-between">
            <span aria-hidden="true" className="font-mono text-sm text-term-faint">
              $ ls -la ./portfolio
            </span>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                triggerRef.current?.focus();
              }}
              className="font-mono text-sm text-term-muted hover:text-matrix-300 focus-visible:outline-none focus-visible:glow-border rounded-sm px-1"
            >
              [ ESC ]
            </button>
          </div>
          <nav className="mt-10 flex-1">
            <ul className="space-y-5">
              {NAV_ITEMS.map((item) => {
                const active = item.id === activeId;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-label={item.id}
                      aria-current={active ? "true" : undefined}
                      onClick={(e) => {
                        navScroll(e, item.id);
                        setOpen(false);
                      }}
                      className={cn(
                        "flex items-baseline gap-3 font-mono text-xl focus-visible:outline-none focus-visible:glow-border rounded-sm",
                        active ? "text-matrix-500 glow-text" : "text-term-muted",
                      )}
                    >
                      <span aria-hidden="true" className="text-xs text-term-faint">
                        {item.index}
                      </span>
                      <span aria-hidden="true">{item.label}</span>
                      {active && (
                        <span aria-hidden="true" className="cursor-blink text-matrix-500">
                          █
                        </span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      )}
    </>
  );
}
