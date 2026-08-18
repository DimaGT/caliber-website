import CommonAnimatedText from "@/components/animations/CommonAnimatedText";
import { CommonScrollAnimated } from "@/components/animations/CommonScrollAnimated";
import TextScramble from "@/components/animations/TextScramble";
import CaliberBrandMark from "@/components/branding/CaliberBrandMark";
import { Link } from "@/i18n/navigation";
import type { ReactNode } from "react";

type CaliberSectionTitleProps = {
  number: string;
  title: ReactNode;
  href?: string;
  cursorText?: string;
  sectionTitleClassName?: string;
};

export default function CaliberSectionTitle({
  number,
  title,
  href,
  cursorText,
  sectionTitleClassName = "pre-grid",
}: CaliberSectionTitleProps) {
  const heading = (
    <CommonAnimatedText
      as="h2"
      className="mxd-split-lines"
      animation="splitLines"
    >
      {title}
    </CommonAnimatedText>
  );

  return (
    <div className="mxd-block">
      <div className={`mxd-section-title ${sectionTitleClassName}`}>
        <div className="container-fluid p-0">
          <div className="row g-0">
            <div className="col-12 col-xl-4 mxd-grid-item">
              <div className="mxd-section-title__data top-number">
                <div className="caliber-section-title__number-row">
                  <CaliberBrandMark variant="rectangle" size={28} />
                  <CommonScrollAnimated
                    className="mxd-section-title__number anim-uni-in-up"
                    as="div"
                    animation="inUp"
                  >
                    <TextScramble className="title-number mxd-scramble">
                      {number}
                    </TextScramble>
                  </CommonScrollAnimated>
                </div>
              </div>
            </div>
            <div className="col-12 col-xl-8 mxd-grid-item">
              <div className="mxd-section-title__title">
                {href ? (
                  <Link
                    className="active-cursor-accent"
                    data-cursor-text={cursorText}
                    href={href}
                  >
                    {heading}
                  </Link>
                ) : (
                  heading
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
