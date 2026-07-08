"use client";

import "lenis/dist/lenis.css";

import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { useViewportHeight } from "@/hooks/useViewportHeight";
import {
  getStableViewportHeight,
  isLikelyMobileBrowserChromeResize,
  refreshStableViewport,
  shouldIgnoreMobileViewportResize,
  shouldUseNativeMobileScroll,
} from "@/lib/viewport";
import { LenisContext } from "@/components/common/LenisContext";
import BlurScrollRoot from "@/components/animations/BlurScrollRoot";
import { CursorProvider } from "@/components/cursor/CursorContext";
import CustomCursor from "@/components/cursor/CustomCursor";

gsap.registerPlugin(ScrollTrigger, CustomEase);
CustomEase.create("hop", ".87, 0, .13, 1");
CustomEase.create("common", ".23, .65, .74, 1.09");
CustomEase.create("custom", ".23, .65, .74, 1.09");

ScrollTrigger.config({
  ignoreMobileResize: true,
  autoRefreshEvents: "visibilitychange,DOMContentLoaded,load",
});

let pageTransitionRevealCompleted = false;

export default function TemplateRuntimeProvider({
  children,
}: {
  children: ReactNode;
}) {
  useViewportHeight();
  const pathname = usePathname();

  const pageTransitionRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const isFirstPathRef = useRef(true);

  useEffect(() => {
    const useNativeMobileScroll = shouldUseNativeMobileScroll();
    document.documentElement.classList.toggle(
      "native-mobile-scroll",
      useNativeMobileScroll,
    );

    const transitionEl = pageTransitionRef.current;
    let transitionTween: gsap.core.Tween | null = null;
    if (transitionEl) {
      if (pageTransitionRevealCompleted) {
        gsap.set(transitionEl, { y: "-100%", pointerEvents: "none" });
      } else {
        pageTransitionRevealCompleted = true;
        transitionTween = gsap.to(transitionEl, {
          y: "-100%",
          duration: 0.7,
          ease: "hop",
          onComplete: () => {
            gsap.set(transitionEl, { pointerEvents: "none" });
          },
        });
      }
    }

    const prevScrollTriggerDefaults = (
      ScrollTrigger.defaults as unknown as () => ScrollTrigger.StaticVars
    )();

    ScrollTrigger.defaults({
      ...prevScrollTriggerDefaults,
      scroller: document.documentElement,
      pinType: useNativeMobileScroll
        ? "transform"
        : document.documentElement.style.transform
          ? "transform"
          : "fixed",
    });

    let instance: Lenis | null = null;
    let tickerFn: ((time: number) => void) | null = null;

    if (useNativeMobileScroll) {
      // JS-driven scroll prevents iOS Safari URL bar from toggling on direction change.
      ScrollTrigger.normalizeScroll({
        allowNestedScroll: true,
      });
    } else {
      instance = new Lenis();
      lenisRef.current = instance;
      instance.on("scroll", ScrollTrigger.update);

      ScrollTrigger.scrollerProxy(document.documentElement, {
        scrollTop(value) {
          const l = lenisRef.current;
          if (!l) {
            if (arguments.length) {
              window.scrollTo(0, value as number);
            }
            return window.pageYOffset || document.documentElement.scrollTop;
          }
          if (arguments.length) {
            l.scrollTo(value ?? 0, { immediate: true });
          }
          return l.scroll;
        },
        getBoundingClientRect() {
          return {
            top: 0,
            left: 0,
            width: window.innerWidth,
            height: getStableViewportHeight(),
          };
        },
        pinType: document.documentElement.style.transform
          ? "transform"
          : "fixed",
      });

      tickerFn = (time: number) => {
        instance?.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    const lenisStateRafId = requestAnimationFrame(() => {
      setLenis(instance);
    });

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh(true);
    });

    void document.fonts.ready.then(() => ScrollTrigger.refresh());

    let lastWidth = window.innerWidth;
    let lastHeight = window.innerHeight;

    const onResize = () => {
      if (isLikelyMobileBrowserChromeResize(lastWidth, lastHeight)) {
        return;
      }

      const widthChanged = window.innerWidth !== lastWidth;
      const heightChanged = window.innerHeight !== lastHeight;
      lastWidth = window.innerWidth;
      lastHeight = window.innerHeight;

      if (shouldIgnoreMobileViewportResize()) {
        if (widthChanged) {
          refreshStableViewport();
          ScrollTrigger.refresh();
        }
        return;
      }

      if (widthChanged || heightChanged) {
        refreshStableViewport();
        ScrollTrigger.refresh();
      }
    };

    const onOrientationChange = () => {
      requestAnimationFrame(() => {
        lastWidth = window.innerWidth;
        lastHeight = window.innerHeight;
        refreshStableViewport();
        ScrollTrigger.refresh();
      });
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onOrientationChange);

    const onPageShow = (event: PageTransitionEvent) => {
      const navEntry = performance.getEntriesByType("navigation")[0] as
        | PerformanceNavigationTiming
        | undefined;
      const isBackForward = navEntry?.type === "back_forward";
      if (event.persisted || isBackForward) {
        const el = pageTransitionRef.current;
        if (el) gsap.set(el, { y: "-100%", pointerEvents: "none" });
      }
    };
    window.addEventListener("pageshow", onPageShow);
    const prevScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    return () => {
      transitionTween?.kill();
      cancelAnimationFrame(lenisStateRafId);
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onOrientationChange);
      window.removeEventListener("pageshow", onPageShow);
      window.history.scrollRestoration = prevScrollRestoration;
      document.documentElement.classList.remove("native-mobile-scroll");
      ScrollTrigger.normalizeScroll(false);
      ScrollTrigger.getAll().forEach((st) => st.kill());
      ScrollTrigger.defaults(prevScrollTriggerDefaults);
      lenisRef.current = null;
      if (tickerFn) {
        gsap.ticker.remove(tickerFn);
      }
      instance?.destroy();
    };
  }, []);

  useLayoutEffect(() => {
    if (isFirstPathRef.current) {
      isFirstPathRef.current = false;
      return;
    }

    const l = lenisRef.current;
    if (l) {
      l.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo(0, 0);
    }

    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, [pathname]);

  return (
    <LenisContext.Provider value={lenis}>
      <CursorProvider>
        <BlurScrollRoot>
          <div
            ref={pageTransitionRef}
            className="mxd-page-transition"
            aria-hidden
          />
          <CustomCursor />
          {children}
        </BlurScrollRoot>
      </CursorProvider>
    </LenisContext.Provider>
  );
}
