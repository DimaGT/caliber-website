import { pickLocalized } from "@/data/works-projects";
import { insightPosts } from "@/data/insights-posts-a";
import { insightPostsB } from "@/data/insights-posts-b";
import {
  FEATURED_INSIGHTS_COUNT,
  INSIGHTS_PER_PAGE,
  insightHref,
  insightsListHref,
  type InsightPost,
} from "@/types/insight";

export { pickLocalized };
export {
  FEATURED_INSIGHTS_COUNT,
  INSIGHTS_PER_PAGE,
  insightAuthor,
  insightHref,
  insightsListHref,
} from "@/types/insight";
export type { InsightChapter, InsightPost } from "@/types/insight";

export const insights: InsightPost[] = [...insightPosts, ...insightPostsB].sort(
  (a, b) => (a.date < b.date ? 1 : -1),
);

export function getAllInsights(): InsightPost[] {
  return insights;
}

export function getFeaturedInsights(): InsightPost[] {
  return insights.slice(0, FEATURED_INSIGHTS_COUNT);
}

export function getInsightBySlug(slug: string): InsightPost | undefined {
  return insights.find((post) => post.slug === slug);
}

export function getInsightPage(page: number): {
  posts: InsightPost[];
  page: number;
  totalPages: number;
} {
  const totalPages = Math.max(1, Math.ceil(insights.length / INSIGHTS_PER_PAGE));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * INSIGHTS_PER_PAGE;
  return {
    posts: insights.slice(start, start + INSIGHTS_PER_PAGE),
    page: safePage,
    totalPages,
  };
}

export function getAdjacentInsights(slug: string): {
  prev: InsightPost | null;
  next: InsightPost | null;
} {
  const index = insights.findIndex((post) => post.slug === slug);
  if (index < 0) return { prev: null, next: null };
  return {
    prev: insights[index + 1] ?? null,
    next: insights[index - 1] ?? null,
  };
}

export function getRelatedInsights(slug: string, count = 3): InsightPost[] {
  return insights.filter((post) => post.slug !== slug).slice(0, count);
}

export function formatInsightDate(isoDate: string, locale: string): string {
  const date = new Date(`${isoDate}T00:00:00`);
  return new Intl.DateTimeFormat(locale === "uk" ? "uk-UA" : "en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}
