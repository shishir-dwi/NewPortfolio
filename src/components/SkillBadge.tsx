"use client";

import { motion } from "framer-motion";

interface SkillBadgeProps {
  name: string;
  category: "language" | "ai" | "web" | "infra";
}

const colors = {
  language: "bg-amber-100 text-amber-700 border-amber-200",
  ai: "bg-sky-100 text-sky-700 border-sky-200",
  web: "bg-indigo-100 text-indigo-700 border-indigo-200",
  infra: "bg-emerald-100 text-emerald-700 border-emerald-200",
};

export default function SkillBadge({ name, category }: SkillBadgeProps) {
  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${colors[category]} transition-colors`}
    >
      {name}
    </motion.span>
  );
}
