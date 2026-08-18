"use client";

import type Lenis from "lenis";
import { useEffect, useState } from "react";

const DARK_HERO_ROUTES = new Set(["/"]);

function normalizePath(pathname: string): string {
  if (!pathname) return "/";
  if (pathname.endsWith("/") && pathname.length > 1) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

function hasDarkHeroRoute(pathname: string): boolean {
  return DARK_HERO_ROUTES.has(normalizePath(pathname));
}

/** White header controls while the dark hero section is behind the header. */
export function useHeaderOverDarkHero(
  pathname: string,
  lenis: Lenis | null,
): boolean {
  const onDarkHeroRoute = hasDarkHeroRoute(pathname);
  const [isOverDarkHero, setIsOverDarkHero] = useState(onDarkHeroRoute);

  useEffect(() => {
    if (!onDarkHeroRoute) {
      setIsOverDarkHero(false);
      return;
    }

    const section = document.querySelector(
      ".mxd-hero-section",
    ) as HTMLElement | null;

    if (!section) {
      setIsOverDarkHero(true);
      return;
    }

    const update = () => {
      const { bottom } = section.getBoundingClientRect();
      setIsOverDarkHero(bottom > 80);
    };

    update();

    if (lenis) {
      const unsub = lenis.on("scroll", update);
      return unsub;
    }

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [lenis, onDarkHeroRoute]);

  return isOverDarkHero;
}
