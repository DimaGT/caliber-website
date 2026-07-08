"use client";

import type Lenis from "lenis";
import { useEffect, type RefObject } from "react";

const THRESHOLD = 10;

function getScrollY(lenis: Lenis | null): number {
  if (lenis) return lenis.animatedScroll;
  return window.scrollY || document.documentElement.scrollTop;
}

/** Hides header past scroll offset (Lenis-aware, replaces jQuery scroll on `.mxd-header`). */
export function useHeaderScrollHidden(
  headerRef: RefObject<HTMLElement | null>,
  lenis: Lenis | null,
): void {
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const sync = () => {
      if (getScrollY(lenis) > THRESHOLD) {
        el.classList.add("is-hidden");
      } else {
        el.classList.remove("is-hidden");
      }
    };

    sync();

    if (lenis) {
      const unsub = lenis.on("scroll", sync);
      return () => {
        unsub();
      };
    }

    window.addEventListener("scroll", sync, { passive: true });
    return () => {
      window.removeEventListener("scroll", sync);
    };
  }, [headerRef, lenis]);
}
