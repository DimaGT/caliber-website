"use client";

import BlurSection from "@/components/animations/BlurSection";
import CommonAnimatedText from "@/components/animations/CommonAnimatedText";
import CommonLoadAnimation, {
  CommonLoadFade,
  CommonLoadItem,
} from "@/components/animations/CommonLoadAnimation";
import TextScramble from "@/components/animations/TextScramble";
import { getAllServicePages, serviceHref } from "@/data/service-pages";
import { Link } from "@/i18n/navigation";
import type { ServicePageDef } from "@/types/service-page";
import Image from "next/image";
import { useTranslations } from "next-intl";

const BUILD_KEYS = ["1", "2", "3", "4", "5"] as const;
const FIT_KEYS = ["1", "2", "3", "4"] as const;
const TAG_A_KEYS = ["1", "2", "3", "4"] as const;
const TAG_B_KEYS = ["1", "2", "3"] as const;

type ServiceDetailProps = {
  page: ServicePageDef;
};

export default function ServiceDetail({ page }: ServiceDetailProps) {
  const t = useTranslations("services");
  const detailPrefix = `detail.pages.${page.slug}` as const;
  const cardPrefix = `stack.cards.${page.cardKey}` as const;

  const tags = [
    ...TAG_A_KEYS.map((n) => t(`${cardPrefix}.tagsA.${n}`)),
    ...TAG_B_KEYS.map((n) => t(`${cardPrefix}.tagsB.${n}`)),
  ];

  return (
    <CommonLoadAnimation>
      <BlurSection className="mxd-section padding-bottom-default">
        <div className="mxd-container grid-l-container">
          <div className="mxd-block loading-wrap">
            <div className="inner-headline">
              <div className="container-fluid p-0">
                <div className="row g-0">
                  <div className="col-12 mxd-grid-item">
                    <CommonLoadFade index={0}>
                      <div className="inner-headline__breadcrumbs loading-fade">
                        <div className="breadcrumbs__nav">
                          <span>
                            <Link href="/">
                              <TextScramble className="mxd-scramble">
                                {t("detail.breadcrumbHome")}
                              </TextScramble>
                            </Link>
                          </span>
                          <span>
                            <Link href="/services">
                              <TextScramble className="mxd-scramble">
                                {t("detail.breadcrumbServices")}
                              </TextScramble>
                            </Link>
                          </span>
                          <span className="current-item">
                            {t(`${cardPrefix}.title`)}
                          </span>
                        </div>
                      </div>
                    </CommonLoadFade>
                  </div>

                  <div className="col-12">
                    <div className="inner-headline__content has-medium-title">
                      <div className="container-fluid p-0">
                        <div className="row g-0">
                          <div className="col-12 col-xl-8 mxd-grid-item">
                            <div className="inner-headline__title pre-subtitle-medium">
                              <CommonAnimatedText
                                as="h1"
                                className="medium loading-split"
                                animation="splitLinesLoad"
                              >
                                {t(`${detailPrefix}.title`)}
                              </CommonAnimatedText>
                            </div>
                            <div className="inner-headline__subtitle">
                              <CommonAnimatedText
                                as="p"
                                className="loading-split"
                                animation="splitLinesLoad"
                              >
                                {t(`${detailPrefix}.lead`)}
                              </CommonAnimatedText>
                            </div>
                            <CommonLoadFade index={1}>
                              <div className="caliber-service-detail__actions loading-fade">
                                <Link
                                  className="btn btn-line btn-line-default caliber-signal-btn"
                                  href="/contact"
                                >
                                  <TextScramble className="btn-caption mxd-scramble">
                                    {t("detail.contactCta")}
                                  </TextScramble>
                                </Link>
                                <Link
                                  className="btn btn-line btn-line-default"
                                  href="/services"
                                >
                                  <TextScramble className="btn-caption mxd-scramble">
                                    {t("detail.allServices")}
                                  </TextScramble>
                                </Link>
                              </div>
                            </CommonLoadFade>
                          </div>
                          <div className="col-12 col-xl-4 mxd-grid-item">
                            <CommonLoadItem index={0}>
                              <div className="caliber-service-detail__media loading-item">
                                <Image
                                  src={page.image}
                                  width={page.imageWidth}
                                  height={page.imageHeight}
                                  alt={t(`${cardPrefix}.title`)}
                                />
                              </div>
                            </CommonLoadItem>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="caliber-service-detail__body">
              <div className="container-fluid p-0">
                <div className="row g-0">
                  <div className="col-12 col-xl-6 mxd-grid-item">
                    <CommonLoadItem index={1}>
                      <section className="caliber-service-detail__section loading-item">
                        <h2 className="caliber-service-detail__heading">
                          {t("detail.buildTitle")}
                        </h2>
                        <ul className="caliber-service-detail__list">
                          {BUILD_KEYS.map((key) => (
                            <li key={key}>{t(`${detailPrefix}.build.${key}`)}</li>
                          ))}
                        </ul>
                      </section>
                    </CommonLoadItem>
                  </div>
                  <div className="col-12 col-xl-6 mxd-grid-item">
                    <CommonLoadItem index={2}>
                      <section className="caliber-service-detail__section loading-item">
                        <h2 className="caliber-service-detail__heading">
                          {t("detail.fitTitle")}
                        </h2>
                        <ul className="caliber-service-detail__list">
                          {FIT_KEYS.map((key) => (
                            <li key={key}>{t(`${detailPrefix}.fit.${key}`)}</li>
                          ))}
                        </ul>
                      </section>
                    </CommonLoadItem>
                  </div>
                  <div className="col-12 mxd-grid-item">
                    <CommonLoadItem index={3}>
                      <section className="caliber-service-detail__section loading-item">
                        <h2 className="caliber-service-detail__heading">
                          {t("detail.approachTitle")}
                        </h2>
                        <p className="t-bold t-large">
                          {t(`${detailPrefix}.approach`)}
                        </p>
                        <div className="caliber-service-detail__tags">
                          {tags.map((tag) => (
                            <TextScramble
                              key={tag}
                              className="tag tag-m meta-tag mxd-scramble"
                            >
                              {tag}
                            </TextScramble>
                          ))}
                        </div>
                      </section>
                    </CommonLoadItem>
                  </div>
                  <div className="col-12 mxd-grid-item">
                    <CommonLoadFade index={2}>
                      <nav
                        className="caliber-service-detail__siblings loading-fade"
                        aria-label={t("detail.breadcrumbServices")}
                      >
                        {getAllServicePages().map((sibling) => {
                          const href = serviceHref(sibling.slug);
                          const label = t(`stack.cards.${sibling.cardKey}.title`);
                          if (sibling.slug === page.slug) {
                            return (
                              <span
                                key={sibling.slug}
                                className="tag tag-m meta-tag caliber-service-detail__sibling is-current"
                              >
                                {label}
                              </span>
                            );
                          }
                          return (
                            <Link
                              key={sibling.slug}
                              href={href}
                              className="tag tag-m meta-tag caliber-service-detail__sibling"
                            >
                              {label}
                            </Link>
                          );
                        })}
                      </nav>
                    </CommonLoadFade>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </BlurSection>
    </CommonLoadAnimation>
  );
}
