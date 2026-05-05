"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const NAV_ITEMS = [
  { label: "./overview.sh", href: "/" },
  { label: "./projects.yml", href: "/projects" },
  { label: "./experience_logs.txt", href: "/experience" },
  { label: "./research.sh", href: "/research" },
  { label: "./contact.sh", href: "/contact" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full lg:w-72 lg:h-screen lg:sticky lg:top-0 border-r border-slate-200 bg-white/90 backdrop-blur z-20 flex flex-col font-mono">
      <div className="p-6 border-b border-slate-200">
        <div className="flex items-center gap-3 mb-2">
          <div className="relative">
            <div className="w-12 h-12 bg-slate-900 rounded text-white flex items-center justify-center text-xl font-bold">
              S_
            </div>
            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white">
              <div className="absolute inset-0 bg-emerald-500 rounded-full pulse-ring"></div>
            </div>
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight font-sans">Shishir Dwivedi</h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest">
              AI & ML Engineer
            </p>
          </div>
        </div>
        <div className="flex gap-2 mt-4 text-xs">
          <a
            href="https://github.com/shishir-dwi"
            target="_blank"
            className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded transition"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/shishir-dwi"
            target="_blank"
            className="px-3 py-1 bg-[#0a66c2]/10 hover:bg-[#0a66c2]/20 text-[#0a66c2] rounded transition"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4">
        <div className="px-6 mb-2 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
          System Documentation
        </div>
        <ul className="space-y-1 text-sm font-medium text-slate-600">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "block px-6 py-2 transition-all border-l-4 border-transparent hover:bg-slate-50",
                  pathname === item.href && "nav-item-active"
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="px-6 mt-8 mb-2 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
          Live Telemetry
        </div>
        <div className="px-6 space-y-3 text-xs">
          <div className="flex justify-between items-center">
            <span className="text-slate-500">System Status</span>
            <span className="text-emerald-600 font-bold">ONLINE</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-500">Uptime</span>
            <span className="text-slate-800">99.99%</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-500">Deployments</span>
            <span className="text-slate-800 font-bold">14+</span>
          </div>
        </div>
      </nav>
    </aside>
  );
}
