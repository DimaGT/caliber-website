import { Metadata } from "next";
import { Locale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/i18n/metadata";
import BlogArticle from "@/components/blogs/blog-article/BlogArticle";
import MoreOnTopic from "@/components/blogs/blog-article/MoreOnTopic";
import {
  getAllInsights,
  getInsightBySlug,
  insightAuthor,
  pickLocalized,
} from "@/data/insights";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export function generateStaticParams() {
  return getAllInsights().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getInsightBySlug(slug);
  if (!post) return {};
  const metaTitle = pickLocalized(post.metaTitle ?? post.title, locale);
  return pageMetadata({
    href: `/insights/${slug}`,
    locale,
    title: metaTitle,
    description: pickLocalized(post.metaDescription ?? post.excerpt, locale),
    keywords: pickLocalized(post.tags, locale).join(", "),
    image: post.image,
    type: "article",
    publishedTime: post.date,
    authors: [insightAuthor.name],
    absoluteTitle: Boolean(post.metaTitle),
  });
}

export default async function BlogArticleSlugPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const post = getInsightBySlug(slug);
  if (!post) notFound();

  return (
    <div className="mxd-page-content inner-page-content">
      <BlogArticle post={post} />
      <MoreOnTopic slug={slug} />
    </div>
  );
}
