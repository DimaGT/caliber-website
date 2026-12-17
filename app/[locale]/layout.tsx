import "@/styles/template.css";
import GoogleTagManager, {
  GoogleTagManagerNoscript,
} from "@/components/analytics/GoogleTagManager";
import Header1 from "@/components/headers/Header1";
import Footer2 from "@/components/footers/Footer2";
import TemplateRuntimeProvider from "@/components/common/TemplateRuntimeProvider";
import MenuRuntimeShell from "@/components/headers/MenuRuntimeShell";
import { ibmPlexMono, ibmPlexSans } from "@/lib/fonts";
import { isTheme, THEME_BOOTSTRAP_SCRIPT } from "@/lib/theme";
import { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  localeAlternates,
} from "@/i18n/metadata";
import { routing } from "@/i18n/routing";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#e23b00",
};

export async function generateMetadata({
  params,
}: Omit<Props, "children">): Promise<Metadata> {
  const { locale: requested } = await params;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;
  const t = await getTranslations({ locale, namespace: "common.meta" });
  const keywords = t("keywords")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t("title"),
      template: `%s | ${SITE_NAME}`,
    },
    description: t("description"),
    keywords,
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: "technology",
    formatDetection: { email: false, address: false, telephone: false },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "48x48" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        {
          url: "/android-chrome-192x192.png",
          sizes: "192x192",
          type: "image/png",
        },
      ],
      apple: [
        { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
      shortcut: "/favicon.ico",
    },
    alternates: localeAlternates("/"),
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: locale === "uk" ? "uk_UA" : "en_US",
      title: t("title"),
      description: t("description"),
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: SITE_NAME,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export default async function RootLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const cookieStore = await cookies();
  const cookieTheme = cookieStore.get("template.theme")?.value;
  const initialTheme = isTheme(cookieTheme) ? cookieTheme : "light";

  return (
    <html
      lang={locale}
      className="no-touch"
      color-scheme={isTheme(cookieTheme) ? cookieTheme : undefined}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP_SCRIPT }}
        />
      </head>
      <body
        className={`${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
        style={
          {
            "--_font-default": "var(--font-ibm-plex-sans)",
            "--_font-accent": "var(--font-ibm-plex-mono)",
          } as React.CSSProperties
        }
      >
        <GoogleTagManagerNoscript />
        <GoogleTagManager />
        <NextIntlClientProvider>
          <TemplateRuntimeProvider>
            <Header1 />
            <MenuRuntimeShell initialTheme={initialTheme} />
            {children}
            <Footer2 name="Caliber" />
          </TemplateRuntimeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
