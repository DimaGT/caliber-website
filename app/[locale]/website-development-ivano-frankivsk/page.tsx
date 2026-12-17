import BlogPreview from "@/components/home/BlogPreview";
import CTA from "@/components/home/CTA";
import IvanoFrankivskLanding from "@/components/local/IvanoFrankivskLanding";
import { pageMetadata } from "@/i18n/metadata";
import { Metadata } from "next";
import { Locale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

const LOCAL_HREF = "/website-development-ivano-frankivsk";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "uk") return {};
  const t = await getTranslations({ locale, namespace: "localIvano.meta" });
  return pageMetadata({
    href: LOCAL_HREF,
    locale,
    title: t("title"),
    description: t("description"),
    keywords: t("keywords"),
    absoluteTitle: true,
    hreflang: false,
  });
}

export default async function IvanoFrankivskPage({ params }: Props) {
  const { locale } = await params;
  if (locale !== "uk") {
    notFound();
  }
  setRequestLocale(locale);

  return (
    <div className="mxd-page-content inner-page-content">
      <IvanoFrankivskLanding />
      <BlogPreview />
      <CTA />
    </div>
  );
}
