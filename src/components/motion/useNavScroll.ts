"use client";

import { useCallback } from "react";
import type { SectionId } from "@/data";
import { useLenis } from "./SmoothScrollProvider";

/**
 * Click handler for in-page anchor nav. With Lenis active it eases to the
 * section; without it (reduced motion / no JS enhancements) the native
 * fragment navigation proceeds untouched.
 */
export function useNavScroll() {
  const lenis = useLenis();

  return useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: SectionId) => {
      if (!lenis) return; // native anchor jump
      e.preventDefault();
      history.pushState(null, "", `#${id}`);
      lenis.scrollTo(`#${id}`, { offset: 0 });
    },
    [lenis],
  );
}
