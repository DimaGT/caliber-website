"use client";

import ColorBends from "@/components/ColorBends/ColorBends";
import CommonAnimatedText from "@/components/animations/CommonAnimatedText";
import CommonLoadAnimation, {
  CommonLoadFade,
  CommonLoadItem,
} from "@/components/animations/CommonLoadAnimation";
import PinnedSection from "@/components/animations/PinnedSection";
import TextScramble from "@/components/animations/TextScramble";
import CaliberBrandMark from "@/components/branding/CaliberBrandMark";
import SmoothAnchorLink from "@/components/common/SmoothAnchorLink";
import { useTranslations } from "next-intl";
import { useRef } from "react";

export default function Hero() {
  const t = useTranslations("home");
  const heroRef = useRef<HTMLDivElement>(null);

  return (
    <CommonLoadAnimation>
      <>
        <PinnedSection className="mxd-section mxd-hero-section no-padding mxd-hero-fullheight loading-wrap caliber-hero">
          <PinnedSection.Inner>
            <div className="mxd-hero-06" ref={heroRef}>
              <div className="mxd-hero-06__media">
                <ColorBends
                  interactionRef={heroRef}
                  colors={["#FF6B00", "#FF3B00", "#FF0000"]}
                  rotation={90}
                  speed={0.1}
                  scale={1}
                  frequency={1}
                  warpStrength={1}
                  mouseInfluence={1}
                  noise={0.1}
                  parallax={0.5}
                  iterations={1}
                  intensity={1.5}
                  bandWidth={6}
                  transparent
                  autoRotate={0.25}
                />
              </div>
              <div className="mxd-hero-06__wrap">
                {/* top group */}
                <div className="mxd-hero-06__top">
                  <div className="mxd-hero-06__tags">
                    <div className="tags-column">
                      <ul>
                        <CommonLoadItem index={0}>
                          <li className="loading-item">
                            <TextScramble className="tag tag-s-mobile tag-permanent-medium mxd-scramble">
                              {t("hero.tags.web")}
                            </TextScramble>
                          </li>
                        </CommonLoadItem>
                        <CommonLoadItem index={1}>
                          <li className="loading-item">
                            <TextScramble className="tag tag-s-mobile tag-permanent-medium mxd-scramble">
                              {t("hero.tags.mobile")}
                            </TextScramble>
                          </li>
                        </CommonLoadItem>
                        <CommonLoadItem index={2}>
                          <li className="loading-item">
                            <TextScramble className="tag tag-s-mobile tag-permanent-medium mxd-scramble">
                              {t("hero.tags.hardware")}
                            </TextScramble>
                          </li>
                        </CommonLoadItem>
                        <CommonLoadItem index={3}>
                          <li className="loading-item">
                            <TextScramble className="tag tag-s-mobile tag-permanent-medium mxd-scramble">
                              {t("hero.tags.saas")}
                            </TextScramble>
                          </li>
                        </CommonLoadItem>
                        <CommonLoadItem index={4}>
                          <li className="loading-item">
                            <TextScramble className="tag tag-s-mobile tag-permanent-medium mxd-scramble">
                              {t("hero.tags.ai")}
                            </TextScramble>
                          </li>
                        </CommonLoadItem>
                      </ul>
                    </div>
                    <div className="tags-column">
                      <ul>
                        <CommonLoadItem index={5}>
                          <li className="loading-item">
                            <TextScramble className="tag tag-s-mobile tag-permanent-medium mxd-scramble">
                              {t("hero.tags.nextjs")}
                            </TextScramble>
                          </li>
                        </CommonLoadItem>
                        <CommonLoadItem index={6}>
                          <li className="loading-item">
                            <TextScramble className="tag tag-s-mobile tag-permanent-medium mxd-scramble">
                              {t("hero.tags.nestjs")}
                            </TextScramble>
                          </li>
                        </CommonLoadItem>
                        <CommonLoadItem index={7}>
                          <li className="loading-item">
                            <TextScramble className="tag tag-s-mobile tag-permanent-medium mxd-scramble">
                              {t("hero.tags.reactNative")}
                            </TextScramble>
                          </li>
                        </CommonLoadItem>
                        <CommonLoadItem index={8}>
                          <li className="loading-item">
                            <TextScramble className="tag tag-s-mobile tag-permanent-medium mxd-scramble">
                              {t("hero.tags.iot")}
                            </TextScramble>
                          </li>
                        </CommonLoadItem>
                        <CommonLoadItem index={9}>
                          <li className="loading-item">
                            <TextScramble className="tag tag-s-mobile tag-permanent-medium mxd-scramble">
                              {t("hero.tags.engineering")}
                            </TextScramble>
                          </li>
                        </CommonLoadItem>
                      </ul>
                    </div>
                  </div>
                  <div className="mxd-hero-06__headline">
                    <CommonAnimatedText
                      as="h1"
                      className="medium permanent loading-split"
                      animation="splitLinesLoad"
                    >
                      {t("hero.title.line1")}
                      <br />
                      {t("hero.title.line2")}
                    </CommonAnimatedText>
                  </div>
                </div>
                {/* bottom group */}
                <div className="mxd-hero-06__bottom">
                  <div className="mxd-hero-06__caption">
                    <CommonAnimatedText
                      as="p"
                      className="t-bold t-permanent loading-split"
                      animation="splitLinesLoad"
                    >
                      {t("hero.caption.part1")}{" "}
                      <span>{t("hero.caption.part2")}</span>
                    </CommonAnimatedText>
                  </div>
                  <CommonLoadFade index={0}>
                    <div className="mxd-hero-06__controls loading-fade caliber-hero-controls">
                      <CaliberBrandMark variant="double-rectangle" size={36} />
                      <SmoothAnchorLink
                        className="btn btn-line-icon btn-line-permanent slide-down"
                        targetId="works"
                      >
                        <TextScramble className="btn-caption mxd-scramble">
                          {t("hero.cta")}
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
          </PinnedSection.Inner>
          <PinnedSection.Trigger />
        </PinnedSection>
      </>
    </CommonLoadAnimation>
  );
}
