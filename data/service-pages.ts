import {
  SERVICE_PAGE_SLUGS,
  type ServiceCardKey,
  type ServicePageDef,
  type ServicePageSlug,
} from "@/types/service-page";

export const SERVICE_PAGES: ServicePageDef[] = [
  {
    slug: "web-systems",
    cardKey: "web",
    image: "/img/avatars/AVATAR_2.png",
    imageWidth: 800,
    imageHeight: 800,
  },
  {
    slug: "mobile-products",
    cardKey: "mobile",
    image: "/img/avatars/AVATAR.8.png",
    imageWidth: 800,
    imageHeight: 800,
  },
  {
    slug: "hardware-iot",
    cardKey: "hardware",
    image: "/img/avatars/AVATAR.6.png",
    imageWidth: 800,
    imageHeight: 800,
  },
  {
    slug: "ai-applications",
    cardKey: "ai",
    image: "/img/avatars/AVATAR.png",
    imageWidth: 800,
    imageHeight: 800,
  },
  {
    slug: "product-partnership",
    cardKey: "partnership",
    image: "/img/avatars/AVATAR_3.png",
    imageWidth: 800,
    imageHeight: 800,
  },
];

const bySlug = new Map(SERVICE_PAGES.map((page) => [page.slug, page]));
const byCardKey = new Map(SERVICE_PAGES.map((page) => [page.cardKey, page]));

export function getAllServicePages(): ServicePageDef[] {
  return SERVICE_PAGES;
}

export function getServicePageBySlug(
  slug: string,
): ServicePageDef | undefined {
  return bySlug.get(slug as ServicePageSlug);
}

export function getServicePageByCardKey(
  key: ServiceCardKey,
): ServicePageDef | undefined {
  return byCardKey.get(key);
}

export function isServicePageSlug(slug: string): slug is ServicePageSlug {
  return (SERVICE_PAGE_SLUGS as readonly string[]).includes(slug);
}

export function serviceHref(slug: ServicePageSlug): `/services/${ServicePageSlug}` {
  return `/services/${slug}`;
}

export function serviceHrefForCard(
  key: ServiceCardKey,
): `/services/${ServicePageSlug}` {
  const page = byCardKey.get(key);
  if (!page) {
    throw new Error(`Unknown service card key: ${key}`);
  }
  return serviceHref(page.slug);
}
