import { getAllInsights, insightHref } from "@/data/insights";
import { getAllServicePages, serviceHref } from "@/data/service-pages";
import { SITE_URL, localeLanguageAlternates } from "@/i18n/metadata";
import { routing } from "@/i18n/routing";
import type { MetadataRoute } from "next";

const staticPaths = [
  "/",
  "/about",
  "/services",
  "/faq",
  "/contact",
  "/works",
  "/insights",
] as const;

type SitemapPath = (typeof staticPaths)[number] | (string & {});

function urlFor(path: SitemapPath, locale: (typeof routing.locales)[number]) {
  const languages = localeLanguageAlternates(path);
  return `${SITE_URL}${languages[locale]}`;
}

function languageAlternates(path: SitemapPath) {
  const languages = localeLanguageAlternates(path);
  return {
    languages: {
      en: `${SITE_URL}${languages.en}`,
      uk: `${SITE_URL}${languages.uk}`,
      "x-default": `${SITE_URL}${languages["x-default"]}`,
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const insights = getAllInsights();
  const lastInsight = insights[0]?.date;

  const staticEntries = staticPaths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: urlFor(path, locale),
      lastModified: lastInsight,
      changeFrequency:
        path === "/" || path === "/insights"
          ? ("weekly" as const)
          : ("monthly" as const),
      priority:
        path === "/" ? 1 : path === "/works" || path === "/services" ? 0.8 : 0.7,
      alternates: languageAlternates(path),
    })),
  );

  const serviceEntries = getAllServicePages().flatMap((page) => {
    const path = serviceHref(page.slug);
    return routing.locales.map((locale) => ({
      url: urlFor(path, locale),
      lastModified: lastInsight,
      changeFrequency: "monthly" as const,
      priority: 0.75,
      alternates: languageAlternates(path),
    }));
  });

  const articleEntries = insights.flatMap((post) => {
    const path = insightHref(post.slug);
    return routing.locales.map((locale) => ({
      url: urlFor(path, locale),
      lastModified: post.date,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: languageAlternates(path),
    }));
  });

  // Ukrainian-only local landing — no EN alternate / no fake hreflang pair.
  const localIvanoPath = "/website-development-ivano-frankivsk";
  const localIvanoEntries: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/uk${localIvanoPath}`,
      lastModified: lastInsight,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  return [
    ...staticEntries,
    ...serviceEntries,
    ...articleEntries,
    ...localIvanoEntries,
  ];
}
