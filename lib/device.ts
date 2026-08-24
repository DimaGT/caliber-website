/** Touch-first viewport used for mobile scroll / animation fallbacks. */
export function isMobileTouch(): boolean {
  if (typeof window === "undefined") return false;
  return (
    "ontouchstart" in window &&
    window.matchMedia("(max-width: 1024px)").matches
  );
}
