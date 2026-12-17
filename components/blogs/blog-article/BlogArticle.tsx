"use client";

import BlurSection from "@/components/animations/BlurSection";
import CommonAnimatedText from "@/components/animations/CommonAnimatedText";
import CommonLoadAnimation, {
  CommonLoadFade,
  CommonLoadItem,
} from "@/components/animations/CommonLoadAnimation";
import TextScramble from "@/components/animations/TextScramble";
import ArticleContactForm from "@/components/blogs/blog-article/ArticleContactForm";
import InsightRichText from "@/components/blogs/blog-article/InsightRichText";
import SmoothAnchorLink from "@/components/common/SmoothAnchorLink";
import {
  formatInsightDate,
  getAdjacentInsights,
  insightAuthor,
  insightHref,
  pickLocalized,
  type InsightPost,
} from "@/data/insights";
import InsightMedia from "@/components/blogs/InsightMedia";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";

export default function BlogArticle({ post }: { post: InsightPost }) {
  const t = useTranslations("blog");
  const locale = useLocale();
  const title = pickLocalized(post.title, locale);
  const tags = pickLocalized(post.tags, locale);
  const excerpt = pickLocalized(post.excerpt, locale);
  const lead = post.lead ? pickLocalized(post.lead, locale) : null;
  const { prev, next } = getAdjacentInsights(post.slug);
  const ctaTitle = post.cta?.title
    ? pickLocalized(post.cta.title, locale)
    : undefined;
  const ctaNote = post.cta ? pickLocalized(post.cta.note, locale) : undefined;

  return (
    <CommonLoadAnimation>
      <>
        <BlurSection className="mxd-section">
          <div className="mxd-container grid-l-container">
            <div className="mxd-block">
              <div className="inner-headline">
                <div className="container-fluid p-0">
                  <div className="row g-0">
                    <div className="col-12 mxd-grid-item">
                      <CommonLoadFade index={0}>
                        <div className="inner-headline__breadcrumbs loading-fade">
                          <div className="breadcrumbs__nav">
                            <span>
                              <Link href="/">
                                <TextScramble className="mxd-scramble">
                                  {t("article.breadcrumbs.home")}
                                </TextScramble>
                              </Link>
                            </span>
                            <span>
                              <Link href="/insights">
                                <TextScramble className="mxd-scramble">
                                  {t("article.breadcrumbs.insights")}
                                </TextScramble>
                              </Link>
                            </span>
                            <span className="current-item">{title}</span>
                          </div>
                        </div>
                      </CommonLoadFade>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mxd-article-area">
              <div className="mxd-article-container mxd-grid-item">
                <div className="mxd-article loading-wrap">
                  <div className="mxd-article__headline">
                    <CommonLoadItem index={0}>
                      <div className="mxd-article__tags loading-item">
                        {tags.map((tag, index) => (
                          <span key={tag}>
                            <TextScramble
                              className={`tag tag-m meta-tag mxd-scramble${index < tags.length - 1 ? " comma-tag" : ""}`}
                            >
                              {tag}
                            </TextScramble>
                          </span>
                        ))}
                      </div>
                    </CommonLoadItem>
                    <div className="mxd-article__title">
                      <CommonAnimatedText
                        as="h1"
                        className="small loading-split"
                        animation="splitLinesLoad"
                      >
                        {title}
                      </CommonAnimatedText>
                    </div>
                    <CommonLoadItem index={1}>
                      <div className="mxd-article__meta loading-item">
                        <div className="mxd-article__data">
                          <span className="tag tag-m meta-tag slash-tag">
                            {formatInsightDate(post.date, locale)}
                          </span>
                          <span className="tag tag-m meta-tag">
                            {post.readMinutes} {t("article.readTimeSuffix")}
                          </span>
                        </div>
                      </div>
                    </CommonLoadItem>
                  </div>
                  <CommonLoadItem index={2}>
                    <div className="mxd-article__thumb loading-item">
                      <InsightMedia post={post} alt={title} />
                    </div>
                  </CommonLoadItem>
                  <div className="mxd-article__content">
                    <div className="mxd-article__block">
                      <p className="mxd-article__excerpt">
                        <InsightRichText text={excerpt} />
                      </p>
                      {lead ? (
                        <p className="mxd-article__normal mxd-article__lead">
                          <InsightRichText text={lead} />
                        </p>
                      ) : null}
                    </div>
                    <div className="mxd-article__block block-table-of-contents">
                      <p className="table-of-contents__title">
                        {t("article.toc.title")}
                      </p>
                      <ul className="table-of-contents__nav">
                        {post.chapters.map((chapter, index) => (
                          <li key={chapter.title.en}>
                            <SmoothAnchorLink targetId={`chapter-${index + 1}`}>
                              {pickLocalized(chapter.title, locale)}
                            </SmoothAnchorLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                    {post.chapters.map((chapter, index) => (
                      <div key={chapter.title.en}>
                        {index === 1 ? (
                          <div className="mxd-article__block block-quote">
                            <blockquote>
                              <p className="quote__text">
                                {pickLocalized(post.quote.text, locale)}
                              </p>
                              <p className="quote__cite">
                                <cite>
                                  {pickLocalized(post.quote.cite, locale)}
                                </cite>
                              </p>
                            </blockquote>
                          </div>
                        ) : null}
                        <div
                          id={`chapter-${index + 1}`}
                          className="mxd-article__block"
                        >
                          <h2 className="mxd-article__chapter-title">
                            {pickLocalized(chapter.title, locale)}
                          </h2>
                          {chapter.paragraphs.map((paragraph) => (
                            <p
                              key={paragraph.en}
                              className="mxd-article__normal"
                            >
                              <InsightRichText
                                text={pickLocalized(paragraph, locale)}
                              />
                            </p>
                          ))}
                          {chapter.list ? (
                            <ul>
                              {chapter.list.map((item) => (
                                <li key={item.en}>
                                  <InsightRichText
                                    text={pickLocalized(item, locale)}
                                  />
                                </li>
                              ))}
                            </ul>
                          ) : null}
                          {chapter.paragraphsAfterList?.map((paragraph) => (
                            <p
                              key={paragraph.en}
                              className="mxd-article__normal"
                            >
                              <InsightRichText
                                text={pickLocalized(paragraph, locale)}
                              />
                            </p>
                          ))}
                          {chapter.faq?.map((item) => (
                            <div
                              key={item.question.en}
                              className="mxd-article__faq-item"
                            >
                              <h3>{pickLocalized(item.question, locale)}</h3>
                              <p className="mxd-article__normal">
                                <InsightRichText
                                  text={pickLocalized(item.answer, locale)}
                                />
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mxd-article-author">
                  <div className="mxd-article-author__data">
                    <a
                      className="mxd-article-author__avatar"
                      href={insightAuthor.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Image
                        alt={insightAuthor.name}
                        src={insightAuthor.avatar}
                        width={300}
                        height={300}
                      />
                    </a>
                    <div className="mxd-article-author__info">
                      <h4 className="mxd-article-author__name">
                        <a
                          href={insightAuthor.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {insightAuthor.name}
                        </a>
                        <small className="mxd-article-author__position">
                          {t("article.author.role")}
                        </small>
                      </h4>
                      <div className="mxd-article-author__socials">
                        <a
                          href={insightAuthor.linkedin}
                          className="tag tag-m tag-bg default"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <TextScramble className="mxd-scramble">
                            LinkedIn
                          </TextScramble>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="mxd-article-author__quote">
                    <p className="mxd-article__normal">
                      {t("article.author.bio")}
                    </p>
                  </div>
                </div>
                <div className="mxd-article-navigation">
                  <div className="container-fluid p-0">
                    <div className="row g-0">
                      <div className="col-6 mxd-article-navigation__navitem left">
                        {prev ? (
                          <>
                            <Link
                              className="btn btn-line-icon btn-line-icon-small btn-line-medium slide-left"
                              href={insightHref(prev.slug)}
                              aria-label={t("article.nav.prevAria")}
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
                                {t("article.nav.prev")}
                              </TextScramble>
                            </Link>
                            <Link
                              className="mxd-article-navigation__link"
                              href={insightHref(prev.slug)}
                            >
                              <span>{pickLocalized(prev.title, locale)}</span>
                            </Link>
                          </>
                        ) : null}
                      </div>
                      <div className="col-6 mxd-article-navigation__navitem right">
                        {next ? (
                          <>
                            <Link
                              className="btn btn-line-icon btn-line-icon-small btn-line-medium slide-right"
                              href={insightHref(next.slug)}
                              aria-label={t("article.nav.nextAria")}
                            >
                              <TextScramble className="btn-caption mxd-scramble">
                                {t("article.nav.next")}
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
                            <Link
                              className="mxd-article-navigation__link"
                              href={insightHref(next.slug)}
                            >
                              <span>{pickLocalized(next.title, locale)}</span>
                            </Link>
                          </>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
                {post.cta ? (
                  <div className="mxd-article__block caliber-insight-cta">
                    <p className="mxd-article__normal t-bold t-large">
                      <InsightRichText text={ctaNote ?? ""} />
                    </p>
                    <div className="caliber-insight-cta__actions">
                      <Link
                        className="btn btn-line btn-line-default caliber-signal-btn"
                        href="/contact"
                      >
                        <TextScramble className="btn-caption mxd-scramble">
                          {t("article.respond.form.submit")}
                        </TextScramble>
                      </Link>
                      <Link
                        className="btn btn-line btn-line-default"
                        href="/services"
                      >
                        <TextScramble className="btn-caption mxd-scramble">
                          {t("article.respond.servicesLink")}
                        </TextScramble>
                      </Link>
                    </div>
                  </div>
                ) : null}
                <ArticleContactForm title={ctaTitle} note={ctaNote} />
              </div>
            </div>
          </div>
        </BlurSection>
      </>
    </CommonLoadAnimation>
  );
}
