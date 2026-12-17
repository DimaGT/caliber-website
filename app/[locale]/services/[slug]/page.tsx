import BlogPreview from "@/components/home/BlogPreview";
import CTA from "@/components/home/CTA";
import ServiceDetail from "@/components/other-pages/services/ServiceDetail";
import {
  getAllServicePages,
  getServicePageBySlug,
  serviceHref,
} from "@/data/service-pages";
import { pageMetadata } from "@/i18n/metadata";
import { Metadata } from "next";
import { Locale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export function generateStaticParams() {
  return getAllServicePages().map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const page = getServicePageBySlug(slug);
  if (!page) return {};
  const t = await getTranslations({ locale, namespace: "services" });
  const meta = `detail.pages.${page.slug}.meta` as const;
  return pageMetadata({
    href: serviceHref(page.slug),
    locale,
    title: t(`${meta}.title`),
    description: t(`${meta}.description`),
    keywords: t(`${meta}.keywords`),
  });
}

export default async function ServiceSlugPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const page = getServicePageBySlug(slug);
  if (!page) notFound();

  return (
    <div className="mxd-page-content inner-page-content">
      <ServiceDetail page={page} />
      <BlogPreview />
      <CTA />
    </div>
  );
}
