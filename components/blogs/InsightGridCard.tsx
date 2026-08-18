"use client";

import { CommonCardBatchAnimated } from "@/components/animations/CommonScrollAnimated";
import TextScramble from "@/components/animations/TextScramble";
import {
  formatInsightDate,
  insightHref,
  pickLocalized,
  type InsightPost,
} from "@/data/insights";
import InsightMedia from "@/components/blogs/InsightMedia";
import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";

type InsightGridCardProps = {
  post: InsightPost;
  titleClassName?: string;
  columns?: 3 | 4;
  className?: string;
  autoPlayVideo?: boolean | "mobile";
};

export default function InsightGridCard({
  post,
  titleClassName = "blog-name-m",
  columns = 3,
  className = "col-12 col-lg-4 mxd-blog-item animate-card-3",
  autoPlayVideo = false,
}: InsightGridCardProps) {
  const locale = useLocale();
  const t = useTranslations("blog");
  const href = insightHref(post.slug);
  const title = pickLocalized(post.title, locale);
  const tags = pickLocalized(post.tags, locale);

  return (
    <CommonCardBatchAnimated className={className} as="div" columns={columns}>
      <div className="mxd-blog-item__date">
        <span className="meta-date">{formatInsightDate(post.date, locale)}</span>
      </div>
      <Link
        className="mxd-blog-item__media active-cursor-permanent"
        data-cursor-text={t("grid.posts.cursor")}
        href={href}
      >
        <InsightMedia post={post} alt={title} autoPlay={autoPlayVideo} />
      </Link>
      <div className="mxd-blog-item__caption">
        <div className="mxd-blog-item__title">
          <Link className={titleClassName} href={href}>
            {title}
          </Link>
        </div>
        <div className="mxd-blog-item__tags">
          {tags.map((tag) => (
            <TextScramble
              key={tag}
              className="tag tag-s tag-medium mxd-scramble"
            >
              {tag}
            </TextScramble>
          ))}
        </div>
      </div>
    </CommonCardBatchAnimated>
  );
}
