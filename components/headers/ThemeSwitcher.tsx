"use client";

import { useCallback, useLayoutEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { safeLocalGet, safeLocalSet } from "@/lib/template/safeStorage";
import { isTheme, THEME_STORAGE_KEY, type Theme } from "@/lib/theme";
import TextScramble from "../animations/TextScramble";

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("color-scheme", theme);
}

function readStoredTheme(): Theme | null {
  const cookie = document.cookie.match(
    /(?:^|; )template\.theme=(dark|light)/,
  )?.[1];
  if (isTheme(cookie)) return cookie;
  const local = safeLocalGet(THEME_STORAGE_KEY);
  return isTheme(local) ? local : null;
}

type ThemeSwitcherProps = {
  initialTheme: Theme;
  isPermanent?: boolean;
};

export default function ThemeSwitcher({
  initialTheme,
  isPermanent = false,
}: ThemeSwitcherProps) {
  const t = useTranslations("common.themeSwitcher");
  const [theme, setTheme] = useState<Theme>(initialTheme);

  useLayoutEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const sync = () => {
      const stored = readStoredTheme();
      const next = stored ?? (media.matches ? "dark" : "light");
      setTheme(next);
      applyTheme(next);
    };

    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const toggle = useCallback(() => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      safeLocalSet(THEME_STORAGE_KEY, next);
      document.cookie = `${THEME_STORAGE_KEY}=${next}; path=/; max-age=31536000; samesite=lax`;
      applyTheme(next);
      return next;
    });
  }, []);

  const isDark = theme === "dark";

  return (
    <button
      id="color-switcher"
      className={`btn mxd-color-switcher ${isPermanent ? "permanent" : ""}`}
      type="button"
      role="switch"
      aria-label={t("ariaLabel")}
      aria-checked={isDark}
      suppressHydrationWarning
      onClick={toggle}
    >
      {isDark ? (
        <>
          <TextScramble className="switcher-text">{t("day")}</TextScramble>
          <span className="switcher-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              version="1.1"
              viewBox="0 0 18 18"
            >
              <path d="M8,0h2v2h-2V0ZM2,2h2v2h-2v-2ZM14,2h2v2h-2v-2ZM6,4h6v2h2v6h-2v2h-6v-2h-2v-6h2v-2ZM0,8h2v2H0v-2ZM16,8h2v2h-2v-2ZM2,14h2v2h-2v-2ZM14,14h2v2h-2v-2ZM8,16h2v2h-2v-2Z" />
            </svg>
          </span>
        </>
      ) : (
        <>
          <TextScramble className="switcher-text">{t("night")}</TextScramble>
          <span className="switcher-icon night">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              version="1.1"
              viewBox="0 0 18 18"
            >
              <path d="M7.7,0h7.7v2.6h-2.6v2.6h-2.6v7.7h2.6v2.6h2.6v2.6h-7.7v-2.6h-2.6v-2.6h-2.6v-7.7h2.6v-2.6h2.6V0Z" />
            </svg>
          </span>
        </>
      )}
    </button>
  );
}
