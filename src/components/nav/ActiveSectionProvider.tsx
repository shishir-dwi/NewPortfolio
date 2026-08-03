"use client";

import { createContext, useContext, useState } from "react";
import type { SectionId } from "@/data";

interface ActiveSectionContextValue {
  activeId: SectionId;
  setActiveId: (id: SectionId) => void;
}

const ActiveSectionContext = createContext<ActiveSectionContextValue>({
  activeId: "overview",
  setActiveId: () => {},
});

export function ActiveSectionProvider({ children }: { children: React.ReactNode }) {
  const [activeId, setActiveId] = useState<SectionId>("overview");
  return (
    <ActiveSectionContext.Provider value={{ activeId, setActiveId }}>
      {children}
    </ActiveSectionContext.Provider>
  );
}

export function useActiveSection() {
  return useContext(ActiveSectionContext);
}
