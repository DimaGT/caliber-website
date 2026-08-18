import { Metadata } from "next";
import { Locale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/i18n/metadata";
import InnerHeadline from "@/components/other-pages/about-us/InnerHeadline";
import Process from "@/components/other-pages/about-us/Process";
import Approach from "@/components/other-pages/about-us/Approach";
import BlogPreview from "@/components/home/BlogPreview";
import CTA from "@/components/home/CTA";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about.meta" });
  return pageMetadata({
    href: "/about",
    locale,
    title: t("title"),
    description: t("description"),
    keywords: t("keywords"),
  });
}

export default async function AboutUsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <InnerHeadline />
      <Process />
      <Approach />
      <BlogPreview />
      <CTA />
    </>
  );
}
