import BlogPreview from "@/components/home/BlogPreview";
import CTA from "@/components/home/CTA";
import Hero from "@/components/home/Hero";
import ProjectsGrid from "@/components/home/ProjectsGrid";
import ServicesList from "@/components/home/ServicesList";
import SplitDescription from "@/components/home/SplitDescription";
import TestimonialsSticky from "@/components/home/TestimonialsSticky";
import UkraineLocalTeaser from "@/components/home/UkraineLocalTeaser";
import { pageMetadata } from "@/i18n/metadata";
import { Metadata } from "next";
import { Locale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home.meta" });
  return pageMetadata({
    href: "/",
    locale,
    title: t("title"),
    description: t("description"),
    keywords: t("keywords"),
    absoluteTitle: true,
  });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="caliber-home">
      <Hero />
      <SplitDescription />
      <ServicesList />
      <UkraineLocalTeaser />
      <div id="works">
        <ProjectsGrid />
      </div>
      <TestimonialsSticky />
      <BlogPreview />
      <CTA />
    </div>
  );
}
