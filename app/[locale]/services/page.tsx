import { Metadata } from "next";
import { Locale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/i18n/metadata";
import InnerHeadline from "@/components/other-pages/services/InnerHeadline";
import ServicesDescriptionStack from "@/components/other-pages/services/ServicesDescriptionStack";
import BlogPreview from "@/components/home/BlogPreview";
import CTA from "@/components/home/CTA";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "services.meta" });
  return pageMetadata({
    href: "/services",
    locale,
    title: t("title"),
    description: t("description"),
    keywords: t("keywords"),
  });
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <InnerHeadline />
      <ServicesDescriptionStack />
      <BlogPreview />
      <CTA />
    </>
  );
}
