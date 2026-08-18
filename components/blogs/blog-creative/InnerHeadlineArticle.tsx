"use client";

import CommonAnimatedText from "@/components/animations/CommonAnimatedText";
import CommonLoadAnimation, {
  CommonLoadFade,
  CommonLoadItem,
} from "@/components/animations/CommonLoadAnimation";
import TextScramble from "@/components/animations/TextScramble";
import SmoothAnchorLink from "@/components/common/SmoothAnchorLink";
import {
  formatInsightDate,
  getAllInsights,
  insightHref,
  pickLocalized,
} from "@/data/insights";
import InsightMedia from "@/components/blogs/InsightMedia";
import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";

export default function InnerHeadlineArticle() {
  const t = useTranslations("blog");
  const locale = useLocale();
  const featured = getAllInsights()[0];
  const href = insightHref(featured.slug);
  const title = pickLocalized(featured.title, locale);
  const excerpt = pickLocalized(featured.excerpt, locale);
  const tags = pickLocalized(featured.tags, locale);

  return (
    <CommonLoadAnimation>
      <>
        <div className="mxd-section">
          <div className="mxd-container fullwidth-container">
            <div className="mxd-block loading-wrap">
              <article className="mxd-post post-featured-fullscreen">
                <div className="mxd-container grid-l-container">
                  <div className="container-fluid p-0">
                    <div className="row g-0">
                      <div className="col-12 mxd-grid-item">
                        <CommonLoadFade index={0}>
                          <div className="inner-headline__breadcrumbs loading-fade">
                            <div className="breadcrumbs__nav permanent">
                              <span>
                                <Link href="/">
                                  <TextScramble className="mxd-scramble">
                                    {t("grid.breadcrumbs.home")}
                                  </TextScramble>
                                </Link>
                              </span>
                              <span className="current-item">
                                {t("grid.breadcrumbs.current")}{" "}
                              </span>
                            </div>
                          </div>
                        </CommonLoadFade>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="post-featured-fullscreen__thumb">
                  <InsightMedia post={featured} alt={title} />
                  <div className="post-featured-fullscreen__cover" />
                </div>
                <div className="post-featured-fullscreen__container">
                  <div className="mxd-container grid-l-container">
                    <div className="container-fluid p-0">
                      <div className="row g-0">
                        <div className="col-12 mxd-grid-item">
                          <CommonLoadFade index={1}>
                            <div className="post-featured-fullscreen__link loading-fade">
                              <Link
                                className="btn btn-line btn-line-permanent"
                                href={href}
                              >
                                <TextScramble className="btn-caption mxd-scramble">
                                  {t("grid.featured.label")}
                                </TextScramble>
                              </Link>
                            </div>
                          </CommonLoadFade>
                        </div>
                        <div className="col-12 col-xl-8 mxd-grid-item">
                          <Link
                            className="post-featured-fullscreen__info active-cursor-permanent"
                            data-cursor-text={t("grid.featured.cursor")}
                            href={href}
                          >
                            <CommonAnimatedText
                              as="h2"
                              className="post-featured-fullscreen__title permanent loading-split"
                              animation="splitLinesLoad"
                            >
                              {title}
                            </CommonAnimatedText>
                            <CommonLoadItem index={0}>
                              <div className="post-featured-fullscreen__excerpt loading-item">
                                <p className="t-large t-permanent">{excerpt}</p>
                              </div>
                            </CommonLoadItem>
                          </Link>
                        </div>
                        <div className="col-12 col-xl-4 mxd-grid-item">
                          <div className="post-featured-fullscreen__aside">
                            <div className="post-featured-fullscreen__meta">
                              <div className="post-featured-fullscreen__data">
                                <CommonLoadItem index={1}>
                                  <span className="tag tag-s-mobile tag-permanent loading-item">
                                    {formatInsightDate(featured.date, locale)}
                                  </span>
                                </CommonLoadItem>
                                <CommonLoadItem index={2}>
                                  <span className="tag tag-s-mobile tag-permanent loading-item">
                                    {featured.readMinutes}{" "}
                                    {t("article.readTimeSuffix")}
                                  </span>
                                </CommonLoadItem>
                              </div>
                              <div className="post-featured-fullscreen__categories">
                                {tags.map((tag, index) => (
                                  <CommonLoadItem key={tag} index={3 + index}>
                                    <span className="loading-item">
                                      <TextScramble className="tag tag-s-mobile tag-permanent mxd-scramble">
                                        {tag}
                                      </TextScramble>
                                    </span>
                                  </CommonLoadItem>
                                ))}
                              </div>
                            </div>
                            <CommonLoadFade index={2}>
                              <div className="post-featured-fullscreen__btngroup align-end-desktop tags-medium-title loading-fade">
                                <SmoothAnchorLink
                                  className="btn btn-line-icon btn-line-icon-small btn-line-permanent slide-down"
                                  targetId="posts"
                                >
                                  <TextScramble className="btn-caption mxd-scramble">
                                    {t("grid.featured.scroll")}
                                  </TextScramble>
                                  <i>
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      version="1.1"
                                      viewBox="0 0 18 18"
                                    >
                                      <path d="M18,10.8h-3.6v-3.6h3.6v3.6ZM7.2,14.4v3.6h3.6v-3.6h3.6v-3.6h-3.6V0h-3.6v10.8h-3.6v3.6s3.6,0,3.6,0ZM3.6,10.8v-3.6H0v3.6h3.6Z" />
                                    </svg>
                                  </i>
                                </SmoothAnchorLink>
                              </div>
                            </CommonLoadFade>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </>
    </CommonLoadAnimation>
  );
}
