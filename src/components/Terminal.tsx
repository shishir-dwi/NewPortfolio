"use client";

import { useState, useEffect, useRef } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface TerminalProps {
  title?: string;
  initialLines?: string[];
  autoType?: string;
  interactive?: boolean;
  className?: string;
}

export default function Terminal({
  title = "sysadmin@ai-cluster:~",
  initialLines = [],
  autoType = "",
  interactive = false,
  className,
}: TerminalProps) {
  const [lines, setLines] = useState<string[]>(initialLines);
  const [typedText, setTypedText] = useState("");
  const [isTyping, setIsTyping] = useState(!!autoType);
  const outputEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (autoType && isTyping) {
      let i = 0;
      const interval = setInterval(() => {
        setTypedText(autoType.slice(0, i + 1));
        i++;
        if (i >= autoType.length) {
          clearInterval(interval);
          setIsTyping(false);
        }
      }, 25);
      return () => clearInterval(interval);
    }
  }, [autoType, isTyping]);

  return (
    <div className={cn("terminal-window font-mono text-sm", className)}>
      <div className="terminal-header">
        <div className="terminal-dot bg-red-500" />
        <div className="terminal-dot bg-amber-500" />
        <div className="terminal-dot bg-emerald-500" />
        <div className="text-[10px] text-slate-400 ml-2">{title}</div>
      </div>
      <div className="p-6 text-slate-300 leading-relaxed min-h-[120px] overflow-y-auto max-h-[400px]">
        {lines.map((line, i) => (
          <div key={i} dangerouslySetInnerHTML={{ __html: line }} />
        ))}
        {autoType && (
          <div className="mt-2">
            <span className="text-emerald-400">➜</span>{" "}
            <span className="text-sky-400">~</span>{" "}
            <span className="text-white font-bold">cat</span> profile.md
            <br />
            <br />
            <span>{typedText}</span>
            {isTyping && <span className="animate-pulse text-white">_</span>}
          </div>
        )}
        {!isTyping && interactive && (
           <div className="mt-4">
             <span className="text-emerald-400">➜</span>{" "}
             <span className="text-sky-400">~</span>{" "}
             <span className="animate-pulse">_</span>
           </div>
        )}
        <div ref={outputEndRef} />
      </div>
    </div>
  );
}
