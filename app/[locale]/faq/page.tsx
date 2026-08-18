import { Metadata } from "next";
import { Locale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/i18n/metadata";
import InnerHeadline from "@/components/other-pages/faq/InnerHeadline";
import BlogPreview from "@/components/home/BlogPreview";
import CTA from "@/components/home/CTA";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "faq.meta" });
  return pageMetadata({
    href: "/faq",
    locale,
    title: t("title"),
    description: t("description"),
    keywords: t("keywords"),
  });
}

export default async function FaqPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <div className="mxd-page-content inner-page-content">
        <InnerHeadline />
        <BlogPreview />
        <CTA />
      </div>
    </>
  );
}
