export type MenuLinkKey =
  | "home"
  | "works"
  | "aboutUs"
  | "services"
  | "faq"
  | "contact"
  | "blog"
  | "singlePost";

export type MenuLinkItem = {
  href: string;
  /** Translation key inside the "common.menu.links" namespace */
  labelKey: MenuLinkKey;
};
