import { Metadata } from "next";
import { Locale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/i18n/metadata";
import InnerHeadlineArticle from "@/components/blogs/blog-creative/InnerHeadlineArticle";
import BlogGrid from "@/components/blogs/blog-creative/BlogGrid";
import CTA from "@/components/blogs/blog-creative/CTA";
import { getInsightPage } from "@/data/insights";

type Props = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ page?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "blog.grid.meta" });
  return pageMetadata({
    href: "/insights",
    locale,
    title: t("title"),
    description: t("description"),
    keywords: t("keywords"),
  });
}

export default async function BlogCreativePage({ params, searchParams }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { page } = await searchParams;
  const listing = getInsightPage(Number(page) || 1);

  return (
    <>
      <InnerHeadlineArticle />
      <BlogGrid
        posts={listing.posts}
        page={listing.page}
        totalPages={listing.totalPages}
      />
      <CTA />
    </>
  );
}
