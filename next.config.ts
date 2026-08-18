import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

function localeRedirect(from: string, to: string) {
  return [
    { source: from, destination: to, permanent: true },
    { source: `/uk${from}`, destination: `/uk${to}`, permanent: true },
  ];
}

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...localeRedirect("/about-us", "/about"),
      ...localeRedirect("/blog-creative", "/insights"),
      ...localeRedirect("/blog-article", "/insights"),
      ...localeRedirect("/blog-article/:slug", "/insights/:slug"),
      ...localeRedirect("/project-details", "/works"),
      ...localeRedirect("/works-grid-sticky", "/works"),
    ];
  },
};

export default withNextIntl(nextConfig);
