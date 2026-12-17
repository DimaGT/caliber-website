"use client";

import PinnedSection from "@/components/animations/PinnedSection";
import CommonAnimatedText from "@/components/animations/CommonAnimatedText";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { CommonScrollAnimated } from "@/components/animations/CommonScrollAnimated";
import TextScramble from "@/components/animations/TextScramble";
import InsightGridCard from "@/components/blogs/InsightGridCard";
import { getFeaturedInsights } from "@/data/insights";

export default function BlogPreview() {
  const t = useTranslations("home");
  const posts = getFeaturedInsights();
  return (
    <>
      <PinnedSection
        blurSection
        pinOnScroll={false}
        className="mxd-section padding-top-number padding-bottom-preview mxd-pinned-scroll-surface mxd-pinned-scroll-surface--5"
      >
        <PinnedSection.Inner>
          <div className="mxd-container grid-l-container">
            {/* Block - Section Title v05 Start */}
            <div className="mxd-block">
              <div className="mxd-section-title pre-subtitle-s controls-bottom-mobile">
                <div className="container-fluid p-0">
                  <div className="row g-0">
                    <div className="col-12 col-xl-4 mxd-grid-item">
                      <div className="mxd-section-title__data top-number">
                        <CommonScrollAnimated
                          className="mxd-section-title__number anim-uni-in-up"
                          as="div"
                          animation="inUp"
                        >
                          <TextScramble className="title-number mxd-scramble">
                            I/05
                          </TextScramble>
                        </CommonScrollAnimated>
                      </div>
                    </div>
                    <div className="col-12 col-xl-6 mxd-grid-item">
                      <div className="mxd-section-title__title pre-controls-mobile">
                        <Link
                          className="active-cursor-accent"
                          data-cursor-text={t("blog.cursorMore")}
                          href={`/insights`}
                        >
                          <CommonAnimatedText
                            as="h2"
                            className="mxd-split-lines"
                            animation="splitLines"
                          >
                            {t("blog.title.line1")}
                            <br />
                            <span className="caliber-signal">
                              {t("blog.title.highlight")}
                            </span>
                          </CommonAnimatedText>
                        </Link>
                      </div>
                    </div>
                    <div className="col-12 col-xl-2 mxd-grid-item">
                      <div className="mxd-section-title__data top-controls">
                        <CommonScrollAnimated
                          className="mxd-section-title__controls justify-end anim-uni-in-up"
                          as="div"
                          animation="inUp"
                        >
                          <Link
                            className="btn btn-line btn-line-default"
                            href={`/insights`}
                          >
                            <TextScramble className="btn-caption mxd-scramble">
                              {t("blog.overview")}
                            </TextScramble>
                          </Link>
                        </CommonScrollAnimated>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Block - Section Title v05 End */}
            {/* Block - Blog Preview Grid x3 Start */}
            <div className="mxd-block">
              <div className="mxd-blog-grid">
                <div className="container-fluid p-0">
                  <div className="row g-0 mxd-blog-grid__gallery">
                    {posts.map((post, index) => (
                      <InsightGridCard
                        key={post.slug}
                        post={post}
                        autoPlayVideo={index === 1}
                        className={`col-12 col-lg-4 mxd-blog-item animate-card-3${index === posts.length - 1 ? " has-margin-bottom" : ""}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* Block - Blog Preview Grid x3 End */}
          </div>
          <PinnedSection.Trigger />
        </PinnedSection.Inner>
      </PinnedSection>
    </>
  );
}
