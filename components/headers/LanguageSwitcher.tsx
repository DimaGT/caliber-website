"use client";

import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import TextScramble from "../animations/TextScramble";

type LanguageSwitcherProps = {
  isPermanent?: boolean;
};

export default function LanguageSwitcher({
  isPermanent = false,
}: LanguageSwitcherProps) {
  const locale = useLocale();
  const t = useTranslations("common.langSwitcher");
  const router = useRouter();
  const pathname = usePathname();
  const [, startTransition] = useTransition();

  const nextLocale = locale === "en" ? "uk" : "en";

  return (
    <button
      id="lang-switcher"
      className={`btn mxd-color-switcher caliber-lang-switcher ${isPermanent ? "permanent" : ""}`}
      type="button"
      aria-label={t("ariaLabel")}
      onClick={() => {
        startTransition(() => {
          router.replace(pathname, { locale: nextLocale });
        });
      }}
    >
      <TextScramble className="switcher-text">
        {nextLocale === "uk" ? "UA" : "EN"}
      </TextScramble>
    </button>
  );
}
