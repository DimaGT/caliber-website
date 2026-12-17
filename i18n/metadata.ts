import type { Metadata } from "next";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export const SITE_URL = "https://calibersystems.io";
export const SITE_NAME = "Caliber Systems";
export const DEFAULT_OG_IMAGE = "/og.png";

type AppHref = Parameters<typeof getPathname>[0]["href"];

export type PageMetadataInput = {
  href: AppHref | (string & {});
  locale: string;
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  authors?: string[];
  noIndex?: boolean;
  /** Use the title as-is (home). Inner pages go through `%s | Caliber Systems`. */
  absoluteTitle?: boolean;
  /**
   * When false, omit hreflang / alternateLocale (locale-only pages with no translation).
   * Default true.
   */
  hreflang?: boolean;
};

function asLocale(locale: string): (typeof routing.locales)[number] {
  return routing.locales.includes(locale as (typeof routing.locales)[number])
    ? (locale as (typeof routing.locales)[number])
    : routing.defaultLocale;
}

function ogLocale(locale: string) {
  return locale === "uk" ? "uk_UA" : "en_US";
}

function keywordList(value?: string) {
  if (!value) return undefined;
  const list = value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  return list.length ? list : undefined;
}

export function absoluteUrl(pathname: string) {
  if (pathname.startsWith("http")) return pathname;
  return `${SITE_URL}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}

export function localeLanguageAlternates(
  href: AppHref | (string & {}),
): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of routing.locales) {
    languages[locale] = getPathname({
      locale,
      href: href as AppHref,
    });
  }
  languages["x-default"] = getPathname({
    locale: routing.defaultLocale,
    href: href as AppHref,
  });
  return languages;
}

export function localeAlternates(
  href: AppHref | (string & {}),
): NonNullable<Metadata["alternates"]> {
  return { languages: localeLanguageAlternates(href) };
}

export function pageMetadata({
  href,
  locale,
  title,
  description,
  keywords,
  image = DEFAULT_OG_IMAGE,
  type = "website",
  publishedTime,
  authors,
  noIndex = false,
  absoluteTitle = false,
  hreflang = true,
}: PageMetadataInput): Metadata {
  const path = getPathname({
    locale: asLocale(locale),
    href: href as AppHref,
  });
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  const displayTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const authorNames = authors?.length ? authors : [SITE_NAME];

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: keywordList(keywords),
    authors: authorNames.map((name) => ({ name })),
    creator: SITE_NAME,
    publisher: SITE_NAME,
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    alternates: hreflang
      ? {
          canonical: path,
          languages: localeLanguageAlternates(href),
        }
      : {
          canonical: path,
        },
    openGraph: {
      type,
      locale: ogLocale(locale),
      ...(hreflang
        ? { alternateLocale: [locale === "uk" ? "en_US" : "uk_UA"] }
        : {}),
      url,
      siteName: SITE_NAME,
      title: displayTitle,
      description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: displayTitle,
        },
      ],
      ...(type === "article" && publishedTime
        ? { publishedTime, authors: authorNames }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: displayTitle,
      description,
      images: [imageUrl],
    },
  };
}
