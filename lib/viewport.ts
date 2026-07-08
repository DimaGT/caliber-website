/** Stable viewport metrics — ignores iOS Safari URL bar resize during scroll. */

let stableHeightPx: number | null = null;
let stableWidthPx: number | null = null;

function readStableViewportHeight(): number {
  if (typeof window === "undefined") return 0;

  // `svh` stays constant when the mobile browser chrome expands or collapses.
  if (typeof CSS !== "undefined" && CSS.supports("height", "100svh")) {
    const probe = document.createElement("div");
    probe.style.cssText =
      "position:fixed;visibility:hidden;pointer-events:none;height:100svh;top:0;left:0;width:0;";
    document.documentElement.appendChild(probe);
    const height = probe.getBoundingClientRect().height;
    probe.remove();
    if (height > 0) return height;
  }

  return window.innerHeight;
}

export function captureStableViewport(): void {
  const height = readStableViewportHeight();
  const width = window.innerWidth;
  stableHeightPx = height;
  stableWidthPx = width;
  document.documentElement.style.setProperty("--vh", `${height * 0.01}px`);
}

export function refreshStableViewport(): void {
  captureStableViewport();
}

export function getStableViewportHeight(): number {
  if (stableHeightPx != null) return stableHeightPx;
  return readStableViewportHeight();
}

export function getStableViewportWidth(): number {
  if (stableWidthPx != null) return stableWidthPx;
  if (typeof window === "undefined") return 0;
  return window.innerWidth;
}

/**
 * Mobile/touch layouts where native scroll + browser chrome must be stabilized
 * (Lenis off, ScrollTrigger.normalizeScroll on).
 */
export function shouldUseNativeMobileScroll(): boolean {
  return shouldIgnoreMobileViewportResize();
}

/** Touch layouts where scroll-driven URL bar resize should be ignored. */
export function shouldIgnoreMobileViewportResize(): boolean {
  if (typeof window === "undefined") return false;
  return (
    "ontouchstart" in window &&
    window.matchMedia("(max-width: 1024px)").matches
  );
}

/** True when resize is likely iOS/Android browser chrome, not orientation or desktop resize. */
export function isLikelyMobileBrowserChromeResize(
  prevWidth: number,
  prevHeight: number,
): boolean {
  if (!shouldIgnoreMobileViewportResize()) return false;
  if (window.innerWidth !== prevWidth) return false;
  const heightDelta = Math.abs(window.innerHeight - prevHeight);
  return heightDelta > 0 && heightDelta < 200;
}

