import type { MenuLinkItem } from "@/types/menu";

export const homeLinks: MenuLinkItem[] = [{ href: "/", labelKey: "home" }];

export const worksLinks: MenuLinkItem[] = [
  { href: "/works", labelKey: "works" },
];

export const pageLinks: MenuLinkItem[] = [
  { href: "/about", labelKey: "aboutUs" },
  { href: "/services", labelKey: "services" },
  { href: "/faq", labelKey: "faq" },
  { href: "/contact", labelKey: "contact" },
];

export const insightLinks: MenuLinkItem[] = [
  { href: "/insights", labelKey: "blog" },
];

/** Flat overlay menu — one level, no nested groups */
export const mainMenuLinks: MenuLinkItem[] = [
  { href: "/", labelKey: "home" },
  { href: "/works", labelKey: "works" },
  { href: "/about", labelKey: "aboutUs" },
  { href: "/services", labelKey: "services" },
  { href: "/faq", labelKey: "faq" },
  { href: "/contact", labelKey: "contact" },
  { href: "/insights", labelKey: "blog" },
];

export const MAIN_MENU_COUNT = mainMenuLinks.length;
