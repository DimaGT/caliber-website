"use client";

import BlurSection from "@/components/animations/BlurSection";
import CommonLoadAnimation, {
    CommonLoadFade,
    CommonLoadItem,
} from "@/components/animations/CommonLoadAnimation";
import TextScramble from "@/components/animations/TextScramble";
import SmoothAnchorLink from "@/components/common/SmoothAnchorLink";
import { socialProfiles } from "@/data/contact";
import {
    useHeroBannersHover,
    type HeroBannerGroupRefs,
} from "@/hooks/useHeroBannersHover";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useMemo, useRef } from "react";

export default function InnerHeadline() {
  const t = useTranslations("about");
  const bannersHoverRef = useRef<HTMLDivElement>(null);
  const trigger1Ref = useRef<HTMLAnchorElement>(null);
  const trigger2Ref = useRef<HTMLAnchorElement>(null);

  const heroBanner1_0 = useRef<HTMLDivElement>(null);
  const heroBanner1_1 = useRef<HTMLDivElement>(null);
  const heroBanner1_2 = useRef<HTMLDivElement>(null);
  const heroBanner2_0 = useRef<HTMLDivElement>(null);
  const heroBanner2_1 = useRef<HTMLDivElement>(null);
  const heroBanner2_2 = useRef<HTMLDivElement>(null);

  const heroBannerGroups = useMemo((): readonly HeroBannerGroupRefs[] => {
    return [
      {
        triggerRef: trigger1Ref,
        bannerRefs: [heroBanner1_0, heroBanner1_1, heroBanner1_2],
      },
      {
        triggerRef: trigger2Ref,
        bannerRefs: [heroBanner2_0, heroBanner2_1, heroBanner2_2],
      },
    ];
  }, [
    trigger1Ref,
    trigger2Ref,
    heroBanner1_0,
    heroBanner1_1,
    heroBanner1_2,
    heroBanner2_0,
    heroBanner2_1,
    heroBanner2_2,
  ]);

  useHeroBannersHover(bannersHoverRef, heroBannerGroups);

  return (
    <CommonLoadAnimation>
      <>
        <BlurSection className="mxd-section loading-wrap">
          <div className="mxd-container fullwidth-container">
            {/* Block - Inner Headline v06 Start */}
            <div className="mxd-block">
              <div className="inner-headline fullheight">
                {/* absolute centered headline */}
                <div className="inner-headline__absolute">
                  <div className="mxd-container">
                    <div className="inner-headline__centered">
                      <CommonLoadItem index={0}>
                        <div className="inner-headline__link loading-item">
                          <SmoothAnchorLink
                            className="btn btn-line btn-line-default"
                            targetId="process"
                          >
                            <TextScramble className="btn-caption mxd-scramble">
                              {t("headline.studio")}
                            </TextScramble>
                          </SmoothAnchorLink>
                        </div>
                      </CommonLoadItem>
                      <CommonLoadItem index={1}>
                        <div
                          ref={bannersHoverRef}
                          className="inner-headline__title banners-hover centered loading-item"
                        >
                          <h1 className="small">
                            {t("headline.title.lead")}{" "}
                            <Link
                              ref={trigger1Ref}
                              className="inner-headline__trigger banners-trigger-1"
                              href={`/works`}
                            >
                              {t("headline.title.link1")}
                            </Link>{" "}
                            {t("headline.title.and")}{" "}
                            <Link
                              ref={trigger2Ref}
                              className="inner-headline__trigger banners-trigger-2"
                              href={`/works`}
                            >
                              {t("headline.title.link2")}
                            </Link>
                          </h1>
                        </div>
                      </CommonLoadItem>
                      {/* banners — branded cutouts, object-fit contain */}
                      <div
                        ref={heroBanner1_0}
                        className="headline-banner-01 portrait image-01"
                      >
                        <Image
                          alt={t("headline.bannerAlt")}
                          src="/img/branded/computer.png"
                          width={378}
                          height={484}
                        />
                      </div>
                      <div
                        ref={heroBanner1_1}
                        className="headline-banner-01 portrait image-02"
                      >
                        <Image
                          alt={t("headline.bannerAlt")}
                          src="/img/branded/TV.png"
                          width={403}
                          height={500}
                        />
                      </div>
                      <div
                        ref={heroBanner1_2}
                        className="headline-banner-01 portrait image-03"
                      >
                        <Image
                          alt={t("headline.bannerAlt")}
                          src="/img/branded/duck.png"
                          width={387}
                          height={494}
                        />
                      </div>
                      <div
                        ref={heroBanner2_0}
                        className="headline-banner-02 portrait image-05"
                      >
                        <Image
                          alt={t("headline.bannerAlt")}
                          src="/img/branded/cosmo.png"
                          width={443}
                          height={500}
                        />
                      </div>
                      <div
                        ref={heroBanner2_1}
                        className="headline-banner-02 portrait image-06"
                      >
                        <Image
                          alt={t("headline.bannerAlt")}
                          src="/img/branded/strawberry.png"
                          width={376}
                          height={487}
                        />
                      </div>
                      <div
                        ref={heroBanner2_2}
                        className="headline-banner-02 portrait image-07"
                      >
                        <Image
                          alt={t("headline.bannerAlt")}
                          src="/img/branded/unicorn.png"
                          width={374}
                          height={487}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                {/* bottom data line */}
                <div className="inner-headline__dataline">
                  <div className="mxd-container">
                    <div className="headline-dataline">
                      <div className="headline-dataline__socials">
                        <ul className="mxd-socials-line centered-mobile">
                          {socialProfiles.map((profile, index) => (
                            <CommonLoadItem key={profile.name} index={index + 2}>
                              <li className="loading-item">
                                <a
                                  className="mxd-socials-line__link"
                                  href={profile.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  <TextScramble className="mxd-scramble">
                                    {profile.name}
                                  </TextScramble>
                                </a>
                              </li>
                            </CommonLoadItem>
                          ))}
                        </ul>
                      </div>
                      <CommonLoadItem index={7}>
                        <div className="headline-dataline__controls loading-item">
                          <SmoothAnchorLink
                            className="btn btn-line-icon btn-line-icon-small btn-line-default slide-down"
                            targetId="process"
                          >
                            <TextScramble className="btn-caption mxd-scramble">
                              {t("headline.scrollToExplore")}
                            </TextScramble>
                            <i>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                version="1.1"
                                viewBox="0 0 18 18"
                              >
                                <path d="M18,10.8h-3.6v-3.6h3.6v3.6ZM7.2,14.4v3.6h3.6v-3.6h3.6v-3.6h-3.6V0h-3.6v10.8h-3.6v3.6s3.6,0,3.6,0ZM3.6,10.8v-3.6H0v3.6h3.6Z" />
                              </svg>
                            </i>
                          </SmoothAnchorLink>
                        </div>
                      </CommonLoadItem>
                    </div>
                  </div>
                </div>
                <div className="mxd-container grid-l-container">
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
                                    {t("headline.breadcrumbs.home")}
                                  </TextScramble>
                                </Link>
                              </span>
                              <span className="current-item">
                                {t("headline.breadcrumbs.current")}{" "}
                              </span>
                            </div>
                          </div>
                        </CommonLoadFade>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Block - Inner Headline v06 End */}
          </div>
        </BlurSection>
      </>
    </CommonLoadAnimation>
  );
}
