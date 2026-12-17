export const SERVICE_PAGE_SLUGS = [
  "web-systems",
  "mobile-products",
  "hardware-iot",
  "ai-applications",
  "product-partnership",
] as const;

export type ServicePageSlug = (typeof SERVICE_PAGE_SLUGS)[number];

/** Keys used in `services.stack.cards` and `home.services.items`. */
export type ServiceCardKey =
  | "web"
  | "mobile"
  | "hardware"
  | "ai"
  | "partnership";

export type ServicePageDef = {
  slug: ServicePageSlug;
  cardKey: ServiceCardKey;
  image: string;
  imageWidth: number;
  imageHeight: number;
};
