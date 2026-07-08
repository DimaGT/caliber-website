"use client";

import { useEffect } from "react";
import {
  captureStableViewport,
  refreshStableViewport,
  shouldIgnoreMobileViewportResize,
} from "@/lib/viewport";

/** Sets a stable `--vh` on the root element (ignores mobile URL bar resize on scroll). */
export function useViewportHeight(): void {
  useEffect(() => {
    captureStableViewport();

    const onResize = () => {
      if (shouldIgnoreMobileViewportResize()) return;
      refreshStableViewport();
    };

    const onOrientationChange = () => {
      requestAnimationFrame(() => {
        refreshStableViewport();
      });
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onOrientationChange);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onOrientationChange);
    };
  }, []);
}
