import BlurSection from "@/components/animations/BlurSection";
import CommonAnimatedText from "@/components/animations/CommonAnimatedText";
import Image from "next/image";
import { CommonScrollAnimated } from "@/components/animations/CommonScrollAnimated";
import TextScramble from "@/components/animations/TextScramble";
import { useTranslations } from "next-intl";
export default function ClientSFeedback() {
  const t = useTranslations("project");
  return (
    <>
      <BlurSection className="mxd-section padding-top-subtitle">
        <div className="mxd-container grid-l-container">
          {/* Block - Testimonials Project Start */}
          <div className="mxd-block">
            <div className="mxd-testimonials-project">
              <div className="container-fluid p-0">
                <div className="row g-0">
                  <div className="col-12 col-xl-11 mxd-grid-item mxd-testimonials-project__item">
                    <div className="mxd-testimonials-project__inner">
                      <div className="mxd-testimonials-project__subtitle pre-manifest">
                        <CommonScrollAnimated
                          className="anim-uni-in-up"
                          as="p"
                          animation="inUp"
                        >
                          <span>/ {t("feedback.label")}</span>
                        </CommonScrollAnimated>
                      </div>
                      <div className="mxd-testimonials-project__manifest fullwidth">
                        <CommonAnimatedText
                          as="p"
                          className="manifest manifest-s mxd-split-lines"
                          animation="splitLines"
                        >
                          {t("feedback.quote")}{" "}
                          <span>{t("feedback.quoteAccent")}</span>
                        </CommonAnimatedText>
                        <CommonScrollAnimated
                          className="mxd-testimonials-project__author anim-uni-in-up"
                          as="div"
                          animation="inUp"
                        >
                          <div className="mxd-testimonials-project__photo round">
                            <Image
                              alt={t("feedback.photoAlt")}
                              src="/img/avatars/300x300_ava-01.webp"
                              width={300}
                              height={300}
                            />
                          </div>
                          <div className="mxd-testimonials-project__data">
                            <p className="mxd-testimonials-project__name">
                              {t("feedback.author")}
                            </p>
                            <p className="mxd-testimonials-project__position">
                              {t("feedback.position")}{" "}
                              <a href="#">
                                <TextScramble className="mxd-scramble">
                                  {t("feedback.company")}
                                </TextScramble>
                              </a>
                            </p>
                          </div>
                        </CommonScrollAnimated>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Block - Testimonials Project End */}
        </div>
      </BlurSection>
    </>
  );
}
