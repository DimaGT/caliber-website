"use client";

import BlurSection from "@/components/animations/BlurSection";
import CommonAnimatedText from "@/components/animations/CommonAnimatedText";
import CommonLoadAnimation, {
  CommonLoadFade,
  CommonLoadItem,
} from "@/components/animations/CommonLoadAnimation";
import PinnedSection from "@/components/animations/PinnedSection";
import {
  CommonScrollAnimated,
  CommonScrollAnimatedLink,
} from "@/components/animations/CommonScrollAnimated";
import TextScramble from "@/components/animations/TextScramble";
import CaliberBrandMark from "@/components/branding/CaliberBrandMark";
import CaliberSectionTitle from "@/components/branding/CaliberSectionTitle";
import ProjectGridCard from "@/components/projects/ProjectGridCard";
import { getAllWorks, getFeaturedWorks } from "@/data/works-projects";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { useTranslations } from "next-intl";

const SERVICE_ITEMS = [
  {
    key: "web" as const,
    href: "/services/web-systems" as const,
    image: "/img/branded/computer.png",
  },
  {
    key: "mobile" as const,
    href: "/services/mobile-products" as const,
    image: "/img/branded/duck.png",
  },
  {
    key: "hardware" as const,
    href: "/services/hardware-iot" as const,
    image: "/img/branded/TV.png",
  },
] as const;

const HERO_TAG_KEYS = ["web", "mobile", "hardware", "saas", "systems"] as const;

export default function IvanoFrankivskLanding() {
  const t = useTranslations("localIvano");
  const projects = getFeaturedWorks();
  const archiveCount = String(getAllWorks().length).padStart(2, "0");

  return (
    <CommonLoadAnimation>
      <>
        {/* Hero — same inner-page pattern as service detail */}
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
                                  {t("hero.breadcrumbHome")}
                                </TextScramble>
                              </Link>
                            </span>
                            <span className="current-item">
                              {t("hero.breadcrumbCurrent")}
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
                              <CommonLoadFade index={1}>
                                <div className="caliber-service-detail__actions loading-fade">
                                  <Link
                                    className="btn btn-default-icon btn-default-accent slide-right"
                                    href="/contact"
                                  >
                                    <TextScramble className="btn-caption mxd-scramble">
                                      {t("hero.ctaPrimary")}
                                    </TextScramble>
                                    <i className="btn-icon">
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        version="1.1"
                                        viewBox="0 0 18 18"
                                        aria-hidden
                                      >
                                        <path d="M10.8,0v3.6h-3.6V0h3.6ZM14.4,10.8h3.6v-3.6h-3.6v-3.6h-3.6v3.6H0v3.6h10.8v3.6h3.6v-3.6ZM10.8,14.4h-3.6v3.6h3.6v-3.6Z" />
                                      </svg>
                                    </i>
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
                              <CommonLoadFade index={2}>
                                <div className="caliber-service-detail__tags loading-fade">
                                  {HERO_TAG_KEYS.map((key) => (
                                    <TextScramble
                                      key={key}
                                      className="tag tag-m meta-tag mxd-scramble"
                                    >
                                      {t(`hero.tags.${key}`)}
                                    </TextScramble>
                                  ))}
                                </div>
                              </CommonLoadFade>
                            </div>
                            <div className="col-12 col-xl-4 mxd-grid-item">
                              <CommonLoadItem index={0}>
                                <div className="caliber-service-detail__media loading-item">
                                  <Image
                                    src="/img/avatars/AVATAR_2.png"
                                    width={800}
                                    height={800}
                                    alt={t("hero.imageAlt")}
                                    priority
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
            </div>
          </div>
        </BlurSection>

        {/* Directions — home services list pattern */}
        <PinnedSection
          blurSection
          className="mxd-section padding-top-number padding-bottom-default mxd-pinned-scroll-surface"
        >
          <PinnedSection.Inner>
            <div className="mxd-container grid-l-container">
              <CaliberSectionTitle
                number={t("services.number")}
                href="/services"
                cursorText={t("services.cursor")}
                title={
                  <>
                    {t("services.titleLine1")}
                    <br />
                    <span className="caliber-signal">
                      {t("services.titleLine2")}
                    </span>
                  </>
                }
              />
              <div className="mxd-block">
                <div className="mxd-services-list no-marquee">
                  {SERVICE_ITEMS.map((service) => (
                    <Link
                      key={service.key}
                      className="mxd-services-list__item active-cursor-image-tr"
                      data-cursor-image={service.image}
                      href={service.href}
                    >
                      <div className="mxd-services-list__divider top" />
                      <div className="container-fluid px-0 mxd-services-list__inner">
                        <div className="row gx-0">
                          <div className="col-12 col-xl-1 mxd-grid-padding">
                            <div className="mxd-services-list__number">
                              <span className="meta-tag caliber-signal">
                                {t(`services.${service.key}.number`)}
                              </span>
                            </div>
                          </div>
                          <div className="col-12 col-xl-6 mxd-grid-padding">
                            <div className="mxd-services-list__title">
                              <h3>{t(`services.${service.key}.title`)}</h3>
                            </div>
                          </div>
                          <div className="col-12 col-xl-5 mxd-grid-padding">
                            <div className="mxd-services-list__descr">
                              <p className="t-medium">
                                {t(`services.${service.key}.text`)}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="mxd-services-list__divider bottom" />
                    </Link>
                  ))}
                </div>
                <CommonScrollAnimated
                  as="p"
                  className="t-bold t-large anim-uni-in-up caliber-local-ivano__connector"
                  animation="inUp"
                >
                  {t("services.connector")}
                </CommonScrollAnimated>
              </div>
            </div>
            <PinnedSection.Trigger />
          </PinnedSection.Inner>
        </PinnedSection>

        {/* Works — home projects grid pattern, full featured set */}
        <PinnedSection
          blurSection
          pinOnScroll={false}
          className="mxd-section padding-top-number padding-bottom-default mxd-pinned-scroll-surface"
        >
          <PinnedSection.Inner>
            <div className="mxd-container grid-l-container">
              <CaliberSectionTitle
                number={t("works.number")}
                href="/works"
                cursorText={t("works.cursor")}
                title={
                  <>
                    {t("works.titleLine1")}
                    <br />
                    <span className="caliber-signal">
                      {t("works.titleLine2")}
                    </span>
                  </>
                }
              />
              <div className="mxd-block">
                <div className="mxd-projects-grid">
                  <div className="container-fluid p-0">
                    <div className="row g-0 mxd-projects-grid__gallery">
                      {projects.map((project) => (
                        <ProjectGridCard
                          key={project.id}
                          project={project}
                          cursorText={t("works.viewSystem")}
                        />
                      ))}
                    </div>
                    <div className="row g-0">
                      <div className="mxd-object-link">
                        <div className="container-fluid p-0">
                          <div className="row g-0 mxd-object-link__wrap">
                            <div className="col-12 col-md-6 col-xl-4 mxd-object-link__item justify-start">
                              <CommonScrollAnimated
                                className="mxd-object-link__object mxd-slide-object"
                                as="div"
                                animation="slideObject"
                              >
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  version="1.1"
                                  viewBox="0 0 259 260"
                                  aria-hidden
                                >
                                  <path d="M143.9,0v28.8h-28.8V0h28.8ZM143.9,28.8v28.8h28.8v-28.8h-28.8ZM172.7,57.6v28.8h28.8v-28.8h-28.8ZM230.2,115.2v-28.8h-28.8v28.8H0v28.8h201.4v28.8h28.8v-28.8h28.8v-28.8h-28.8ZM172.7,201.6h28.8v-28.8h-28.8v28.8ZM143.9,230.4h28.8v-28.8h-28.8v28.8ZM114.3,260h28.8v-28.8h-28.8v28.8Z" />
                                </svg>
                              </CommonScrollAnimated>
                            </div>
                            <div className="col-12 col-md-6 col-xl-4 mxd-object-link__item justify-end">
                              <div className="mxd-object-link__content">
                                <CommonScrollAnimated
                                  className="mxd-object-link__btnholder anim-uni-in-up"
                                  as="div"
                                  animation="inUp"
                                >
                                  <Link
                                    className="btn btn-line btn-line-default"
                                    href="/works"
                                  >
                                    <TextScramble className="btn-caption mxd-scramble">
                                      {t("works.viewAll")}
                                    </TextScramble>
                                  </Link>
                                </CommonScrollAnimated>
                                <CommonScrollAnimatedLink
                                  className="caliber-works-archive active-cursor-permanent anim-uni-in-up"
                                  href="/works"
                                  animation="inUp"
                                  data-cursor-text={t("works.allSystemsCursor")}
                                >
                                  <span className="caliber-works-archive__meta">
                                    <TextScramble className="caliber-works-archive__index mxd-scramble">
                                      {t("works.number")}
                                    </TextScramble>
                                    <span
                                      className="caliber-works-archive__mark"
                                      aria-hidden="true"
                                    />
                                  </span>
                                  <span className="caliber-works-archive__count">
                                    {archiveCount}
                                  </span>
                                  <span className="caliber-works-archive__label">
                                    <TextScramble className="mxd-scramble">
                                      {t("works.archive")}
                                    </TextScramble>
                                  </span>
                                </CommonScrollAnimatedLink>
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
            <PinnedSection.Trigger />
          </PinnedSection.Inner>
        </PinnedSection>

        {/* Process */}
        <PinnedSection
          blurSection
          className="mxd-section padding-top-number padding-bottom-default mxd-pinned-scroll-surface"
        >
          <PinnedSection.Inner>
            <div className="mxd-container grid-l-container">
              <CaliberSectionTitle
                number={t("process.number")}
                title={
                  <>
                    {t("process.titleLine1")}
                    <br />
                    <span className="caliber-signal">
                      {t("process.titleLine2")}
                    </span>
                  </>
                }
              />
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
                              {t("process.text")}
                            </CommonAnimatedText>
                          </div>
                          <div className="mxd-split-descr__tags">
                            <div className="caliber-split-descr__tags-row">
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
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <PinnedSection.Trigger />
          </PinnedSection.Inner>
        </PinnedSection>

        {/* Geography */}
        <PinnedSection
          blurSection
          className="mxd-section padding-top-number padding-bottom-default mxd-pinned-scroll-surface"
        >
          <PinnedSection.Inner>
            <div className="mxd-container grid-l-container">
              <CaliberSectionTitle
                number={t("geo.number")}
                title={
                  <>
                    {t("geo.titleLine1")}
                    <br />
                    <span className="caliber-signal">{t("geo.titleLine2")}</span>
                  </>
                }
              />
              <div className="mxd-block">
                <div className="container-fluid p-0">
                  <div className="row g-0">
                    <div className="col-12 col-xl-8 mxd-grid-item">
                      <CommonAnimatedText
                        as="p"
                        className="t-bold t-large mxd-split-lines"
                        animation="splitLines"
                      >
                        {t("geo.text")}
                      </CommonAnimatedText>
                      <CommonScrollAnimated
                        as="div"
                        className="anim-uni-in-up caliber-local-ivano__geo-cta"
                        animation="inUp"
                      >
                        <Link
                          className="btn btn-default-icon btn-default-accent slide-right"
                          href="/contact"
                        >
                          <TextScramble className="btn-caption mxd-scramble">
                            {t("hero.ctaPrimary")}
                          </TextScramble>
                          <i className="btn-icon">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              version="1.1"
                              viewBox="0 0 18 18"
                              aria-hidden
                            >
                              <path d="M10.8,0v3.6h-3.6V0h3.6ZM14.4,10.8h3.6v-3.6h-3.6v-3.6h-3.6v3.6H0v3.6h10.8v3.6h3.6v-3.6ZM10.8,14.4h-3.6v3.6h3.6v-3.6Z" />
                            </svg>
                          </i>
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
      </>
    </CommonLoadAnimation>
  );
}
