import type { LocalizedList, LocalizedText } from "@/types/project";

export type InsightFaqItem = {
  question: LocalizedText;
  answer: LocalizedText;
};

export type InsightChapter = {
  title: LocalizedText;
  paragraphs: LocalizedText[];
  list?: LocalizedText[];
  /** Extra body copy rendered after an optional list. */
  paragraphsAfterList?: LocalizedText[];
  /** When set, rendered as Q&A under the chapter heading (no FAQ JSON-LD yet). */
  faq?: InsightFaqItem[];
};

export type InsightPost = {
  slug: string;
  date: string;
  readMinutes: number;
  image: string;
  imageWidth: number;
  imageHeight: number;
  /** Cover video. Paused by default; plays on hover. */
  video?: string;
  /** Visible H1 */
  title: LocalizedText;
  /** Optional document/OG title when it should differ from H1 */
  metaTitle?: LocalizedText;
  /** Card / listing blurb */
  excerpt: LocalizedText;
  /** Optional meta description when it should differ from excerpt */
  metaDescription?: LocalizedText;
  /** Optional lead under H1 (falls back to excerpt) */
  lead?: LocalizedText;
  /** Optional contact CTA copy at the end of the article */
  cta?: {
    title?: LocalizedText;
    note: LocalizedText;
  };
  tags: LocalizedList;
  quote: {
    text: LocalizedText;
    cite: LocalizedText;
  };
  chapters: InsightChapter[];
};

export const insightAuthor = {
  name: "Dimitriy Caliber",
  role: "CEO & Founder, Caliber Systems",
  avatar: "/img/avatars/Dimitriy.png",
  linkedin: "https://www.linkedin.com/in/caliber-it/",
} as const;

export const INSIGHTS_PER_PAGE = 6;
export const FEATURED_INSIGHTS_COUNT = 3;

export const INSIGHTS_PATH = "/insights";

export function insightHref(slug: string): string {
  return `${INSIGHTS_PATH}/${slug}`;
}

export function insightsListHref(page = 1): string {
  if (page <= 1) return INSIGHTS_PATH;
  return `${INSIGHTS_PATH}?page=${page}`;
}
