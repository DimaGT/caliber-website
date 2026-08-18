"use client";

import BlurSection from "@/components/animations/BlurSection";
import CommonAnimatedText from "@/components/animations/CommonAnimatedText";
import CommonLoadAnimation, { CommonLoadFade } from "@/components/animations/CommonLoadAnimation";
import TextScramble from "@/components/animations/TextScramble";
import CalendlyCard from "@/components/other-pages/contact/CalendlyCard";
import ContactForm from "@/components/other-pages/contact/ContactForm";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
export default function InnerHeadline() {
  const t = useTranslations("contact");
  return (
    <CommonLoadAnimation>
      <>
        <BlurSection className="mxd-section">
          <div className="mxd-container grid-l-container">
            {/* Block - Inner Headline v05 Start */}
            <div className="mxd-block loading-wrap">
              <div className="inner-headline">
                <div className="container-fluid p-0">
                  <div className="row g-0">
                    <div className="col-12 mxd-grid-item">
                      {/* breadcrumbs */}
                      <CommonLoadFade index={0}>
                        <div className="inner-headline__breadcrumbs loading-fade">
                          <div className="breadcrumbs__nav">
                            <span>
                              <Link href={`/`}>
                                <TextScramble className="mxd-scramble">
                                  {t("headline.breadcrumbHome")}
                                </TextScramble>
                              </Link>
                            </span>
                            <span className="current-item">
                              {t("headline.breadcrumbCurrent")}{" "}
                            </span>
                          </div>
                        </div>
                      </CommonLoadFade>
                    </div>
                    <div className="col-12">
                      {/* content */}
                      <div className="inner-headline__content has-medium-title">
                        <div className="container-fluid p-0">
                          <div className="row g-0">
                            <div className="col-12 col-xl-6 mxd-grid-item">
                              <div className="inner-headline__title">
                                <CommonAnimatedText
                                  as="h1"
                                  className="medium loading-split"
                                  animation="splitLinesLoad"
                                >
                                  {t("headline.title")}
                                </CommonAnimatedText>
                              </div>
                              <CommonLoadFade index={1}>
                                <CalendlyCard />
                              </CommonLoadFade>
                            </div>
                            <div className="col-12 col-xl-6">
                              {/* split header caption */}
                              <div className="inner-headline__caption split-caption-title pre-form">
                                <div className="mxd-grid-item">
                                  <CommonAnimatedText
                                    as="p"
                                    className="t-bold t-large loading-split"
                                    animation="splitLinesLoad"
                                  >
                                    {t("headline.intro")}{" "} <br />
                                    <span>{t("headline.introSpan")}</span>
                                  </CommonAnimatedText>
                                </div>
                              </div>
                              <ContactForm />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Block - Inner Headline v05 End */}

          </div>
        </BlurSection>
      </>
    </CommonLoadAnimation>
  );
}
