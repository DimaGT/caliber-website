"use client";

import BlurSection from "@/components/animations/BlurSection";
import CommonAnimatedText from "@/components/animations/CommonAnimatedText";
import CommonLoadAnimation, {
  CommonLoadFade,
  CommonLoadItem,
} from "@/components/animations/CommonLoadAnimation";
import TextScramble from "@/components/animations/TextScramble";
import ProjectGridCard from "@/components/projects/ProjectGridCard";
import { getFeaturedWorks } from "@/data/works-projects";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

const SERVICE_LINKS = [
  {
    key: "web" as const,
    href: "/services/web-systems" as const,
  },
  {
    key: "mobile" as const,
    href: "/services/mobile-products" as const,
  },
  {
    key: "hardware" as const,
    href: "/services/hardware-iot" as const,
  },
];

export default function IvanoFrankivskLanding() {
  const t = useTranslations("localIvano");
  const projects = getFeaturedWorks().slice(0, 3);

  return (
    <CommonLoadAnimation>
      <>
        <BlurSection className="mxd-section padding-bottom-default">
          <div className="mxd-container grid-l-container">
            <div className="mxd-block loading-wrap">
              <div className="inner-headline">
                <div className="container-fluid p-0">
                  <div className="row g-0">
                    <div className="col-12 col-xl-10 mxd-grid-item">
                      <div className="inner-headline__title pre-subtitle-medium">
                        <CommonAnimatedText
                          as="h1"
                          className="medium loading-split"
                          animation="splitLinesLoad"
                        >
                          {t("hero.titleLine1")}
                          <br />
                          {t("hero.titleLine2")}
                        </CommonAnimatedText>
                      </div>
                      <div className="inner-headline__subtitle">
                        <CommonAnimatedText
                          as="p"
                          className="loading-split"
                          animation="splitLinesLoad"
                        >
                          {t("hero.lead")}
                        </CommonAnimatedText>
                        <CommonAnimatedText
                          as="p"
                          className="loading-split"
                          animation="splitLinesLoad"
                        >
                          {t("hero.leadGeo")}
                        </CommonAnimatedText>
                      </div>
                      <CommonLoadFade index={0}>
                        <div className="caliber-local-ivano__actions loading-fade">
                          <Link
                            className="btn btn-line btn-line-default caliber-signal-btn"
                            href="/contact"
                          >
                            <TextScramble className="btn-caption mxd-scramble">
                              {t("hero.ctaPrimary")}
                            </TextScramble>
                          </Link>
                          <Link
                            className="btn btn-line btn-line-default"
                            href="/works"
                          >
                            <TextScramble className="btn-caption mxd-scramble">
                              {t("hero.ctaSecondary")}
                            </TextScramble>
                          </Link>
                        </div>
                      </CommonLoadFade>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </BlurSection>

        <BlurSection className="mxd-section padding-bottom-default">
          <div className="mxd-container grid-l-container">
            <div className="mxd-block">
              <CommonLoadItem index={0}>
                <h2 className="caliber-local-ivano__heading loading-item">
                  {t("services.title")}
                </h2>
              </CommonLoadItem>
              <div className="container-fluid p-0">
                <div className="row g-0">
                  {SERVICE_LINKS.map((item, index) => (
                    <div
                      key={item.key}
                      className="col-12 col-md-4 mxd-grid-item"
                    >
                      <CommonLoadItem index={index + 1}>
                        <div className="caliber-local-ivano__service loading-item">
                          <h3>{t(`services.${item.key}.title`)}</h3>
                          <p className="t-medium">
                            {t(`services.${item.key}.text`)}
                          </p>
                          <Link
                            className="btn btn-line btn-line-default"
                            href={item.href}
                          >
                            <TextScramble className="btn-caption mxd-scramble">
                              {t(`services.${item.key}.link`)}
                            </TextScramble>
                          </Link>
                        </div>
                      </CommonLoadItem>
                    </div>
                  ))}
                </div>
              </div>
              <CommonLoadFade index={1}>
                <p className="caliber-local-ivano__also loading-fade t-medium">
                  {t("services.connector")}
                </p>
              </CommonLoadFade>
            </div>
          </div>
        </BlurSection>

        <BlurSection className="mxd-section padding-bottom-default">
          <div className="mxd-container grid-l-container">
            <div className="mxd-block">
              <div className="caliber-local-ivano__works-head">
                <h2 className="caliber-local-ivano__heading">
                  {t("works.title")}
                </h2>
                <Link className="btn btn-line btn-line-default" href="/works">
                  <TextScramble className="btn-caption mxd-scramble">
                    {t("works.all")}
                  </TextScramble>
                </Link>
              </div>
              <div className="mxd-projects-grid">
                <div className="container-fluid p-0">
                  <div className="row g-0 mxd-projects-grid__gallery">
                    {projects.map((project) => (
                      <ProjectGridCard
                        key={project.id}
                        project={project}
                        cursorText={t("works.cursor")}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </BlurSection>

        <BlurSection className="mxd-section padding-bottom-default">
          <div className="mxd-container grid-l-container">
            <div className="mxd-block caliber-local-ivano__copy">
              <h2 className="caliber-local-ivano__heading">
                {t("process.title")}
              </h2>
              <p className="t-bold t-large">{t("process.text")}</p>
            </div>
          </div>
        </BlurSection>

        <BlurSection className="mxd-section padding-bottom-default">
          <div className="mxd-container grid-l-container">
            <div className="mxd-block caliber-local-ivano__copy">
              <h2 className="caliber-local-ivano__heading">{t("geo.title")}</h2>
              <p className="t-bold t-large">{t("geo.text")}</p>
            </div>
          </div>
        </BlurSection>

        <BlurSection className="mxd-section padding-bottom-default">
          <div className="mxd-container grid-l-container">
            <div className="mxd-block caliber-local-ivano__final">
              <h2 className="caliber-local-ivano__heading">{t("cta.title")}</h2>
              <p className="t-bold t-large">{t("cta.text")}</p>
              <Link
                className="btn btn-line btn-line-default caliber-signal-btn"
                href="/contact"
              >
                <TextScramble className="btn-caption mxd-scramble">
                  {t("cta.button")}
                </TextScramble>
              </Link>
            </div>
          </div>
        </BlurSection>
      </>
    </CommonLoadAnimation>
  );
}
