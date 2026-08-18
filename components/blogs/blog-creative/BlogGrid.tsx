"use client";

import BlurSection from "@/components/animations/BlurSection";
import { CommonCardBatchAnimated } from "@/components/animations/CommonScrollAnimated";
import TextScramble from "@/components/animations/TextScramble";
import {
  formatInsightDate,
  insightHref,
  insightsListHref,
  pickLocalized,
  type InsightPost,
} from "@/data/insights";
import InsightMedia from "@/components/blogs/InsightMedia";
import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";

export default function BlogGrid({
  posts,
  page,
  totalPages,
}: {
  posts: InsightPost[];
  page: number;
  totalPages: number;
}) {
  const t = useTranslations("blog");
  const locale = useLocale();

  return (
    <BlurSection
      id="posts"
      className="mxd-section bg-color-base padding-bottom-tag-m"
    >
      <div className="mxd-container grid-l-container">
        <div className="mxd-posts-area">
          <div className="mxd-posts-container fullwidth-posts-container">
            <div className="mxd-posts-grid">
              <div className="container-fluid p-0">
                <div className="row g-0 mxd-posts-grid__row">
                  {posts.map((post) => {
                    const title = pickLocalized(post.title, locale);
                    const tags = pickLocalized(post.tags, locale);
                    const href = insightHref(post.slug);
                    return (
                      <CommonCardBatchAnimated
                        key={post.slug}
                        className="col-12 col-md-6 col-xl-4 mxd-grid-item mxd-posts-grid__item animate-card-3"
                        as="div"
                        columns={3}
                      >
                        <article className="mxd-post post-simple-alt">
                          <div className="post-simple-alt__date">
                            <span className="meta-date">
                              {formatInsightDate(post.date, locale)}
                            </span>
                          </div>
                          <Link
                            className="post-simple-alt__media active-cursor-permanent"
                            data-cursor-text={t("grid.posts.cursor")}
                            href={href}
                          >
                            <InsightMedia post={post} alt={title} />
                          </Link>
                          <div className="post-simple-alt__caption">
                            <div className="post-simple-alt__title">
                              <h3>
                                <Link href={href}>{title}</Link>
                              </h3>
                            </div>
                            <div className="post-simple-alt__tags">
                              {tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="tag tag-s tag-medium"
                                >
                                  <TextScramble className="mxd-scramble">
                                    {tag}
                                  </TextScramble>
                                </span>
                              ))}
                            </div>
                          </div>
                        </article>
                      </CommonCardBatchAnimated>
                    );
                  })}
                </div>
              </div>
            </div>
            {totalPages > 1 ? (
              <div className="mxd-blog-pagination pagination-fullwidth mxd-grid-item">
                <div className="mxd-blog-pagination__inner">
                  <nav className="mxd-blog-pagination__items">
                    {page > 1 ? (
                      <Link
                        className="mxd-blog-pagination__item blog-pagination-control prev btn btn-line-icon btn-line-default slide-left"
                        href={insightsListHref(page - 1)}
                        aria-label={t("grid.pagination.prevAria")}
                      >
                        <i>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            version="1.1"
                            viewBox="0 0 18 18"
                          >
                            <path d="M7.2,18v-3.6h3.6v3.6h-3.6ZM3.6,7.2H0v3.6h3.6v3.6h3.6v-3.6h10.8v-3.6H7.2v-3.6h-3.6s0,3.6,0,3.6ZM7.2,3.6h3.6V0h-3.6v3.6Z" />
                          </svg>
                        </i>
                        <TextScramble className="btn-caption mxd-scramble">
                          {t("grid.pagination.prev")}
                        </TextScramble>
                      </Link>
                    ) : null}
                    {Array.from({ length: totalPages }, (_, index) => {
                      const pageNumber = index + 1;
                      const href = insightsListHref(pageNumber);
                      return (
                        <Link
                          key={pageNumber}
                          href={href}
                          className={`mxd-blog-pagination__item blog-pagination-number btn mxd-scramble${pageNumber === page ? " active" : ""}`}
                        >
                          <span className="btn-caption">
                            {String(pageNumber).padStart(2, "0")}
                          </span>
                        </Link>
                      );
                    })}
                    {page < totalPages ? (
                      <Link
                        className="mxd-blog-pagination__item blog-pagination-control next btn btn-line-icon btn-line-default slide-right"
                        href={insightsListHref(page + 1)}
                        aria-label={t("grid.pagination.nextAria")}
                      >
                        <TextScramble className="btn-caption mxd-scramble">
                          {t("grid.pagination.next")}
                        </TextScramble>
                        <i>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            version="1.1"
                            viewBox="0 0 18 18"
                          >
                            <path d="M10.8,0v3.6h-3.6V0h3.6ZM14.4,10.8h3.6v-3.6h-3.6v-3.6h-3.6v3.6H0v3.6h10.8v3.6h3.6v-3.6ZM10.8,14.4h-3.6v3.6h3.6v-3.6Z" />
                          </svg>
                        </i>
                      </Link>
                    ) : null}
                  </nav>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </BlurSection>
  );
}
