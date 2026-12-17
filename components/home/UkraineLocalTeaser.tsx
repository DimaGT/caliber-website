"use client";

import BlurSection from "@/components/animations/BlurSection";
import { CommonScrollAnimated } from "@/components/animations/CommonScrollAnimated";
import TextScramble from "@/components/animations/TextScramble";
import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";

/** Short Ukraine/geo teaser — Ukrainian locale only. */
export default function UkraineLocalTeaser() {
  const locale = useLocale();
  const t = useTranslations("localIvano.homeTeaser");

  if (locale !== "uk") return null;

  return (
    <BlurSection className="mxd-section padding-bottom-default">
      <div className="mxd-container grid-l-container">
        <div className="mxd-block caliber-ukraine-teaser">
          <CommonScrollAnimated
            as="h2"
            className="caliber-local-ivano__heading anim-uni-in-up"
            animation="inUp"
          >
            {t("title")}
          </CommonScrollAnimated>
          <CommonScrollAnimated
            as="p"
            className="t-bold t-large anim-uni-in-up"
            animation="inUp"
          >
            {t("text")}
          </CommonScrollAnimated>
          <CommonScrollAnimated
            as="div"
            className="anim-uni-in-up"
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
    </BlurSection>
  );
}
