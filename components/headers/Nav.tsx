"use client";

/* eslint-disable react-hooks/refs -- RefObjects passed to `ref={}`; slotters only touch refs in callbacks */
import type { MutableRefObject } from "react";
import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import AutoplayLoopVideo from "@/components/media/AutoplayLoopVideo";
import { mainMenuLinks, MAIN_MENU_COUNT } from "@/data/menu";
import { useMxdMenuGsap, useMxdMenuGsapRefs } from "@/hooks/useMxdMenuGsap";
import TextScramble from "@/components/animations/TextScramble";
import CaliberLogo from "@/components/branding/CaliberLogo";
import {
  contactAddress,
  contactEmail,
  contactMailto,
  contactPhone,
  contactPhoneHref,
  socialLinks,
} from "@/data/contact";

function normalizePath(p: string): string {
  if (!p) return "/";
  const t = p.endsWith("/") && p.length > 1 ? p.slice(0, -1) : p;
  return t || "/";
}

function pathMatches(pathname: string, href: string): boolean {
  const path = normalizePath(pathname);
  const target = normalizePath(href);
  if (path === target) return true;
  if (target !== "/" && path.startsWith(`${target}/`)) return true;
  return false;
}

function makeSlotters<T>(
  arr: MutableRefObject<(T | null)[]>,
  len: number,
): ((el: T | null) => void)[] {
  return Array.from({ length: len }, (_, i) => (el: T | null) => {
    arr.current[i] = el;
  });
}

type NavProps = {
  navNode: HTMLElement | null;
  toggleNode: HTMLElement | null;
  hamburgerNode: HTMLElement | null;
  setNavNode: (el: HTMLElement | null) => void;
  registerMenuReset: (fn: (() => void) | null) => void;
};

export default function Nav({
  navNode,
  toggleNode,
  hamburgerNode,
  setNavNode,
  registerMenuReset,
}: NavProps) {
  const pathname = usePathname();
  const t = useTranslations("common.menu");
  const g = useMxdMenuGsapRefs();

  const itemClass = (href: string) =>
    `main-menu__item${pathMatches(pathname, href) ? " main-menu__item--current" : ""}`;

  const headerSlots = useMemo(() => makeSlotters(g.headerSplitTargets, 3), [g]);
  const mainSlots = useMemo(
    () => makeSlotters(g.mainMenuLinkSpans, MAIN_MENU_COUNT * 2),
    [g],
  );
  const contactSlots = useMemo(() => makeSlotters(g.contactAnchors, 9), [g]);
  const contactRevealSlots = useMemo(
    () => makeSlotters(g.contactRevealTargets, 9),
    [g],
  );
  const footerSlots = useMemo(() => makeSlotters(g.footerSplitTargets, 3), [g]);
  const dividerSlots = useMemo(
    () => makeSlotters(g.dividers, MAIN_MENU_COUNT + 1),
    [g],
  );
  const liSlots = useMemo(
    () => makeSlotters(g.menuItemLis, MAIN_MENU_COUNT),
    [g],
  );
  const toggleSlots = useMemo(
    () => makeSlotters(g.menuToggles, MAIN_MENU_COUNT),
    [g],
  );

  useMxdMenuGsap(navNode, toggleNode, hamburgerNode, registerMenuReset, g);

  return (
    <nav className="mxd-menu mxd-menu--gsap" ref={setNavNode}>
      <div ref={g.backdrop} className="mxd-menu__backdrop" />
      {/* Menu Overlay Start */}
      <div ref={g.overlay} className="mxd-menu__overlay">
        <div
          ref={g.content}
          className="mxd-menu__content"
          data-lenis-prevent=""
        >
          {/* Menu Logo Start */}
          <div className="mxd-menu__logo">
            <Link href={`/`} className="menu-logo">
              <CaliberLogo variant="menu" className="menu-logo__image" />
              <span className="visually-hidden" ref={headerSlots[0]}>
                Caliber
              </span>
              <span className="visually-hidden" ref={headerSlots[1]}>
                Systems
              </span>
            </Link>
          </div>
          {/* Menu Logo End */}
          {/* Menu Media Start */}
          <div className="mxd-menu__media">
            <div ref={g.mediaWrapper} className="menu-media__wrapper">
              <AutoplayLoopVideo
                sources={[{ type: "video/mp4", src: "/video/neon_main.mp4" }]}
              />
            </div>
          </div>
          {/* Menu Media End */}
          {/* Main Navigation Start */}
          <div className="mxd-menu__navigation">
            <div className="mxd-menu__inner">
              <div className="mxd-menu__shadow shadow-top" />
              <div className="mxd-menu__caption">
                <p ref={headerSlots[2]}>
                  {t("captionLine1")}
                  <br />
                  {t("captionLine2")}
                </p>
              </div>
              {/* left side */}
              <div className="mxd-menu__left">
                <div className="main-menu">
                  <div className="main-menu__content">
                    <ul id="main-menu" className="main-menu__accordion">
                      {mainMenuLinks.map((link, index) => (
                        <li
                          key={link.href}
                          ref={liSlots[index]}
                          className={itemClass(link.href)}
                        >
                          {index === 0 ? (
                            <div
                              ref={dividerSlots[0]}
                              className="main-menu__divider divider-top"
                            />
                          ) : null}
                          <div
                            ref={toggleSlots[index]}
                            className="main-menu__toggle"
                          >
                            <Link className="main-menu__link" href={link.href}>
                              <span
                                ref={mainSlots[index * 2]}
                                className="main-menu__number"
                              >
                                {`/ ${String(index + 1).padStart(2, "0")}`}
                              </span>
                              <span
                                ref={mainSlots[index * 2 + 1]}
                                className="main-menu__caption"
                              >
                                {t(`links.${link.labelKey}`)}
                              </span>
                            </Link>
                          </div>
                          <div
                            ref={dividerSlots[index + 1]}
                            className="main-menu__divider divider-bottom"
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              {/* right side */}
              <div className="mxd-menu__right">
                <div className="menu-contact">
                  <div className="menu-contact__item">
                    <ul className="menu-contact__list">
                      <li>
                        <a
                          ref={contactSlots[0]}
                          className="tag tag-m"
                          href={contactMailto}
                        >
                          <TextScramble
                            ref={contactRevealSlots[0]}
                            className="mxd-scramble"
                          >
                            {contactEmail}
                          </TextScramble>
                        </a>
                      </li>
                      <li>
                        <a
                          ref={contactSlots[1]}
                          className="tag tag-m"
                          href={contactPhoneHref}
                        >
                          <TextScramble
                            ref={contactRevealSlots[1]}
                            className="mxd-scramble"
                          >
                            {contactPhone}
                          </TextScramble>
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div className="menu-contact__item">
                    <ul className="menu-contact__list">
                      <li>
                        <span ref={contactSlots[2]} className="tag tag-m">
                          <span ref={contactRevealSlots[2]}>
                            {contactAddress}
                          </span>
                        </span>
                      </li>
                    </ul>
                  </div>
                  <div className="menu-contact__item">
                    <ul className="menu-contact__list">
                      <li>
                        <a
                          ref={contactSlots[3]}
                          className="tag tag-m"
                          href={socialLinks.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <TextScramble
                            ref={contactRevealSlots[3]}
                            className="mxd-scramble"
                          >
                            LinkedIn
                          </TextScramble>
                        </a>
                      </li>
                      <li>
                        <a
                          ref={contactSlots[4]}
                          className="tag tag-m"
                          href={socialLinks.clutch}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <TextScramble
                            ref={contactRevealSlots[4]}
                            className="mxd-scramble"
                          >
                            Clutch
                          </TextScramble>
                        </a>
                      </li>
                      <li>
                        <a
                          ref={contactSlots[5]}
                          className="tag tag-m"
                          href={socialLinks.behance}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <TextScramble
                            ref={contactRevealSlots[5]}
                            className="mxd-scramble"
                          >
                            Behance
                          </TextScramble>
                        </a>
                      </li>
                      <li>
                        <a
                          ref={contactSlots[6]}
                          className="tag tag-m"
                          href={socialLinks.upwork}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <TextScramble
                            ref={contactRevealSlots[6]}
                            className="mxd-scramble"
                          >
                            Upwork
                          </TextScramble>
                        </a>
                      </li>
                      <li>
                        <a
                          ref={contactSlots[7]}
                          className="tag tag-m"
                          href={socialLinks.trustpilot}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <TextScramble
                            ref={contactRevealSlots[7]}
                            className="mxd-scramble"
                          >
                            Trustpilot
                          </TextScramble>
                        </a>
                      </li>
                      <li>
                        <Link
                          ref={contactSlots[8]}
                          className="tag tag-m"
                          href="/contact"
                        >
                          <TextScramble
                            ref={contactRevealSlots[8]}
                            className="mxd-scramble"
                          >
                            {t("contactLabel")}
                          </TextScramble>
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              {/* data bottom line */}
              <div className="mxd-menu__shadow" />
              <div className="mxd-menu__data">
                <div className="menu-data__left">
                  <p ref={footerSlots[0]} className="menu-data__text">
                    {t("engineeredBy")}{" "}
                    <Link ref={footerSlots[1]} href="/">
                      <TextScramble className="mxd-scramble">
                        {t("brand")}
                      </TextScramble>
                    </Link>
                  </p>
                </div>
                <div className="menu-data__right">
                  <p ref={footerSlots[2]} className="menu-data__text">
                    ©{new Date().getFullYear()}
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Main Navigation End */}
        </div>
      </div>
      {/* Menu Overlay End */}
    </nav>
  );
}
