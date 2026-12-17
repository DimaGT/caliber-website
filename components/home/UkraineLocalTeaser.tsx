"use client";

import CommonAnimatedText from "@/components/animations/CommonAnimatedText";
import { CommonScrollAnimated } from "@/components/animations/CommonScrollAnimated";
import PinnedSection from "@/components/animations/PinnedSection";
import TextScramble from "@/components/animations/TextScramble";
import CaliberSectionTitle from "@/components/branding/CaliberSectionTitle";
import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";

/** Short Ukraine/geo teaser — Ukrainian locale only. Matches home section patterns. */
export default function UkraineLocalTeaser() {
  const locale = useLocale();
  const t = useTranslations("localIvano.homeTeaser");

  if (locale !== "uk") return null;

  return (
    <PinnedSection
      blurSection
      className="mxd-section padding-top-number padding-bottom-default mxd-pinned-scroll-surface caliber-ukraine-teaser-section"
    >
      <PinnedSection.Inner>
        <div className="mxd-container grid-l-container">
          <CaliberSectionTitle
            number={t("number")}
            href="/website-development-ivano-frankivsk"
            cursorText={t("cursor")}
            title={
              <>
                {t("titleLine1")}
                <br />
                <span className="caliber-signal">{t("titleLine2")}</span>
              </>
            }
          />
          <div className="mxd-block caliber-ukraine-teaser">
            <div className="container-fluid p-0">
              <div className="row g-0">
                <div className="col-12 col-xl-8 mxd-grid-item">
                  <CommonAnimatedText
                    as="p"
                    className="t-bold t-large mxd-split-lines"
                    animation="splitLines"
                  >
                    {t("text")}
                  </CommonAnimatedText>
                  <CommonScrollAnimated
                    as="div"
                    className="anim-uni-in-up caliber-local-ivano__geo-cta"
                    animation="inUp"
                  >
                    <Link
                      className="btn btn-line btn-line-default caliber-signal-btn"
                      href="/website-development-ivano-frankivsk"
                    >
                      <TextScramble className="btn-caption mxd-scramble">
                        {t("link")}
                      </TextScramble>
                    </Link>
                  </CommonScrollAnimated>
                </div>
              </div>
            </div>
          </div>
        </div>
        <PinnedSection.Trigger />
      </PinnedSection.Inner>
    </PinnedSection>
  );
}
