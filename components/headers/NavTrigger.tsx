"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import CommonLoadAnimation, {
  CommonLoadFade,
} from "@/components/animations/CommonLoadAnimation";
import TextScramble from "@/components/animations/TextScramble";
import LanguageSwitcher from "@/components/headers/LanguageSwitcher";
import ThemeSwitcher from "@/components/headers/ThemeSwitcher";

type NavTriggerProps = {
  initialTheme: "light" | "dark";
  setToggleNode: (el: HTMLDivElement | null) => void;
  setHamburgerNode: (el: HTMLElement | null) => void;
};

export default function NavTrigger({
  initialTheme,
  setToggleNode,
  setHamburgerNode,
}: NavTriggerProps) {
  const tMenu = useTranslations("common.menu");
  const tHeader = useTranslations("common.header");
  return (
    <CommonLoadAnimation>
      <CommonLoadFade index={0}>
        <div className="mxd-menu__contain loading-fade">
          <div className="caliber-header-pin">
            <Link
              className="btn mxd-header__link slide-right"
              href="/contact"
              aria-label={tHeader("startProjectAria")}
            >
              <span className="btn-caption">
                <TextScramble className="mxd-scramble">
                  {tHeader("startProject")}
                </TextScramble>
              </span>
              <i>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  version="1.1"
                  viewBox="0 0 18 18"
                >
                  <path d="M3.1,15.6h2.4v2.4h-2.4v-2.4ZM10.2,18h2.4v-2.4h-2.4v2.4ZM14.9,4.7H5.5V0H.8v2.4h2.4v11.8h9.4v-2.4h-7.1v-4.7h9.4v2.4h2.4v-4.7h-2.4ZM12.5,11.8h2.4v-2.4h-2.4v2.4Z" />
                </svg>
              </i>
            </Link>
            <LanguageSwitcher />
            <ThemeSwitcher initialTheme={initialTheme} />
            <div className="mxd-menu__toggle" ref={setToggleNode}>
              <a
                href="#0"
                className="mxd-menu__hamburger"
                aria-label={tMenu("openAria")}
                ref={setHamburgerNode}
              >
                <div className="hamburger__line" />
                <div className="hamburger__line" />
              </a>
            </div>
          </div>
        </div>
      </CommonLoadFade>
    </CommonLoadAnimation>
  );
}
