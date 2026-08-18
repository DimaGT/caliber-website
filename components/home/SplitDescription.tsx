import CommonAnimatedText from "@/components/animations/CommonAnimatedText";
import { CommonScrollAnimated } from "@/components/animations/CommonScrollAnimated";
import PinnedSection, {
  PinnedSectionInner,
  PinnedSectionTrigger,
} from "@/components/animations/PinnedSection";
import TextScramble from "@/components/animations/TextScramble";
import CaliberBrandMark from "@/components/branding/CaliberBrandMark";
import CaliberSectionTitle from "@/components/branding/CaliberSectionTitle";
import { useTranslations } from "next-intl";
export default function SplitDescription() {
  const t = useTranslations("home");
  return (
    <>
      <PinnedSection
        blurSection
        className="mxd-section blur-section padding-top-number padding-bottom-default padding-bottom-tags-mobile mxd-pinned-scroll-surface mxd-pinned-scroll-surface--1"
      >
        <PinnedSectionInner>
          <div className="mxd-container grid-l-container">
            <CaliberSectionTitle
              number="A/01"
              href="/about"
              cursorText={t("split.cursor")}
              title={
                <>
                  {t("split.title.line1")}
                  <br />
                  <span className="caliber-signal">
                    {t("split.title.line2")}
                  </span>
                </>
              }
            />
            {/* Block - Split Description Start */}
            <div className="mxd-block">
              <div className="mxd-split-descr">
                <div className="container-fluid p-0">
                  <div className="row g-0">
                    <div className="col-12 col-lg-5 mxd-grid-item">
                      <div className="mxd-split-descr__image caliber-split-descr__image">
                        <video
                          src="/video/neon_orange.mp4"
                          width={663}
                          height={442}
                          autoPlay
                          loop
                          muted
                          playsInline
                        />
                      </div>
                    </div>
              
                    <div className="col-12 col-lg-7 mxd-grid-item">
                      <div className="mxd-split-descr__wrap">
                        <div className="mxd-split-descr__content">
                          <CommonAnimatedText
                            as="p"
                            className="t-bold t-large mxd-split-lines"
                            animation="splitLines"
                          >
                            {t("split.description.part1")}
                          </CommonAnimatedText>
                          <CommonAnimatedText
                            as="p"
                            className="t-bold t-large mxd-split-lines"
                            animation="splitLines"
                          >
                            {t("split.description.part2")}
                          </CommonAnimatedText>
                        </div>
                        <div className="mxd-split-descr__tags">
                          <div className="caliber-split-descr__tags-row">
                            <div className="caliber-split-descr__tag-col">
                              <CommonScrollAnimated
                                className="caliber-split-descr__tag-mark anim-uni-in-up"
                                as="div"
                                animation="inUp"
                              >
                                <CaliberBrandMark
                                  variant="double-rectangle"
                                  size={36}
                                />
                              </CommonScrollAnimated>
                              <div className="caliber-split-descr__tag-list">
                                <CommonScrollAnimated
                                  className="tag meta-tag tag-m anim-uni-in-up"
                                  as="span"
                                  animation="inUp"
                                >
                                  <TextScramble className="mxd-scramble">
                                    {t("split.tags.webSystems")}
                                  </TextScramble>
                                </CommonScrollAnimated>
                                <CommonScrollAnimated
                                  className="tag meta-tag tag-m anim-uni-in-up"
                                  as="span"
                                  animation="inUp"
                                >
                                  <TextScramble className="mxd-scramble">
                                    {t("split.tags.mobileApps")}
                                  </TextScramble>
                                </CommonScrollAnimated>
                                <CommonScrollAnimated
                                  className="tag meta-tag tag-m anim-uni-in-up"
                                  as="span"
                                  animation="inUp"
                                >
                                  <TextScramble className="mxd-scramble">
                                    {t("split.tags.hardwareIot")}
                                  </TextScramble>
                                </CommonScrollAnimated>
                              </div>
                            </div>
                            <div className="caliber-split-descr__tag-col">
                              <CommonScrollAnimated
                                className="caliber-split-descr__tag-mark anim-uni-in-up"
                                as="div"
                                animation="inUp"
                              >
                                <CaliberBrandMark
                                  variant="double-rectangle"
                                  size={36}
                                />
                              </CommonScrollAnimated>
                              <div className="caliber-split-descr__tag-list">
                                <CommonScrollAnimated
                                  className="tag meta-tag tag-m anim-uni-in-up"
                                  as="span"
                                  animation="inUp"
                                >
                                  <TextScramble className="mxd-scramble">
                                    {t("split.tags.saasPlatforms")}
                                  </TextScramble>
                                </CommonScrollAnimated>
                                <CommonScrollAnimated
                                  className="tag meta-tag tag-m anim-uni-in-up"
                                  as="span"
                                  animation="inUp"
                                >
                                  <TextScramble className="mxd-scramble">
                                    {t("split.tags.aiProducts")}
                                  </TextScramble>
                                </CommonScrollAnimated>
                                <CommonScrollAnimated
                                  className="tag meta-tag tag-m anim-uni-in-up"
                                  as="span"
                                  animation="inUp"
                                >
                                  <TextScramble className="mxd-scramble">
                                    {t("split.tags.longTermPartner")}
                                  </TextScramble>
                                </CommonScrollAnimated>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Block - Split Description End */}
          </div>
          <PinnedSectionTrigger />
        </PinnedSectionInner>
      </PinnedSection>
    </>
  );
}
