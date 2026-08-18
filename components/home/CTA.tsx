import BlurSection from "@/components/animations/BlurSection";
import CaliberAnimatedGradient from "@/components/animations/CaliberAnimatedGradient";
import CommonAnimatedText from "@/components/animations/CommonAnimatedText";
import { CommonScrollAnimated } from "@/components/animations/CommonScrollAnimated";
import TextScramble from "@/components/animations/TextScramble";
import { Link } from "@/i18n/navigation";
import CommonGravityPortfolioObjects from "@/components/animations/CommonGravityPortfolioObjects";
import CommonGravitySection from "@/components/animations/CommonGravitySection";
import { useTranslations } from "next-intl";
export default function CTA() {
  const t = useTranslations("home");
  return (
    <>
      <BlurSection className="mxd-section">
        <div className="mxd-container fullwidth-container">
          {/* Block - CTA with Matter.js Objects Start */}
          <div className="mxd-block">
            <CommonGravitySection>
              <div className="mxd-promo mxd-gravity-section caliber-gravity">
                <div className="caliber-gravity__bg" aria-hidden="true">
                  <CaliberAnimatedGradient />
                </div>
                <div className="mxd-promo__wrap">
                  <CommonGravityPortfolioObjects />
                  <div className="mxd-promo__content">
                    <CommonScrollAnimated
                      className="mxd-promo__btngroup anim-uni-in-up"
                      as="div"
                      animation="inUp"
                    >
                      <Link
                        className="btn btn-line btn-line-permanent"
                        href={`/contact`}
                      >
                        <TextScramble className="btn-caption mxd-scramble">
                          {t("cta.bookCall")}
                        </TextScramble>
                      </Link>
                    </CommonScrollAnimated>
                    <div className="mxd-promo__caption">
                      <Link
                        className="active-cursor-permanent"
                        data-cursor-text={t("cta.cursor")}
                        href={`/contact`}
                      >
                        <CommonAnimatedText
                          as="h2"
                          className="mxd-split-lines permanent"
                          animation="splitLines"
                        >
                          {t("cta.title")}
                        </CommonAnimatedText>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </CommonGravitySection>
          </div>
          {/* Block - CTA with Matter.js Objects End */}
        </div>
      </BlurSection>
    </>
  );
}
