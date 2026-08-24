import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Blur appears only after the section has scrolled into view, not when it merely touches the viewport edge. */
const BLUR_SCROLL_START = "top 88%";
const BLUR_SCROLL_END = "bottom bottom";
const TOP_SCROLL_THRESHOLD = 4;

export function setBlurOverlayVisible(
  container: HTMLElement,
  visible: boolean,
) {
  gsap.set(container, { display: visible ? "block" : "none" });
}

function shouldSuppressBlurAtTop(): boolean {
  return window.scrollY <= TOP_SCROLL_THRESHOLD;
}

export function createBlurScrollTrigger(
  trigger: HTMLElement,
  container: HTMLElement,
): { scrollTrigger: ScrollTrigger; cleanup: () => void } {
  setBlurOverlayVisible(container, false);

  const syncBlur = (visible: boolean) => {
    if (visible && shouldSuppressBlurAtTop()) {
      setBlurOverlayVisible(container, false);
      return;
    }
    setBlurOverlayVisible(container, visible);
  };

  const scrollTrigger = ScrollTrigger.create({
    trigger,
    start: BLUR_SCROLL_START,
    end: BLUR_SCROLL_END,
    onEnter: () => syncBlur(true),
    onLeave: () => syncBlur(false),
    onEnterBack: () => syncBlur(true),
    onLeaveBack: () => syncBlur(false),
  });

  const onScroll = () => {
    if (shouldSuppressBlurAtTop()) {
      setBlurOverlayVisible(container, false);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });

  if (shouldSuppressBlurAtTop()) {
    setBlurOverlayVisible(container, false);
  }

  return {
    scrollTrigger,
    cleanup: () => {
      window.removeEventListener("scroll", onScroll);
      scrollTrigger.kill();
    },
  };
}
