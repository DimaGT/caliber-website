import BlurSection from "@/components/animations/BlurSection";
import CaliberLogo from "@/components/branding/CaliberLogo";
import FooterBackToTop from "@/components/footers/FooterBackToTop";
import {
    contactAddress,
    contactEmail,
    contactMailto,
    contactPhone,
    contactPhoneHref,
    socialProfiles,
} from "@/data/contact";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";

import {
    CommonScrollAnimated,
    CommonScrollAnimatedLink,
} from "@/components/animations/CommonScrollAnimated";
export default async function Footer2({ name = "Caliber" }: { name?: string }) {
  const t = await getTranslations("common.footer");
  return (
    <BlurSection as="footer" className="mxd-footer mxd-demo-footer">
      <div className="mxd-container grid-l-container">
        {/* Footer Block - Navigation v2 Start */}
        <div className="mxd-block">
          <div className="container-fluid p-0">
            <div className="row g-0">
              <div className="col-12 col-xl-6 mxd-footer__item">
                <nav className="mxd-footer__nav02">
                  <div className="container-fluid p-0">
                    <div className="row g-0">
                      <div className="col-12 col-md-6 mxd-footer-nav02__item mxd-grid-item">
                        <div className="mxd-footer-nav02__block">
                          <div className="mxd-footer-nav02__title">
                            <CommonScrollAnimated
                              className="footer-data anim-uni-slide-down"
                              as="p"
                              animation="slideDownLine"
                            >
                              <span>/ {t("discover")}</span>
                            </CommonScrollAnimated>
                          </div>
                          <div className="mxd-footer-nav02__list">
                            <ul>
                              <li>
                                <CommonScrollAnimatedLink
                                  className="anim-uni-slide-down"
                                  href={`/`}
                                  animation="slideDownLine"
                                >
                                  <span>{t("nav.home")}</span>
                                </CommonScrollAnimatedLink>
                              </li>
                              <li>
                                <CommonScrollAnimatedLink
                                  className="anim-uni-slide-down"
                                  href={`/about`}
                                  animation="slideDownLine"
                                >
                                  <span>{t("nav.about")}</span>
                                </CommonScrollAnimatedLink>
                              </li>
                              <li>
                                <CommonScrollAnimatedLink
                                  className="anim-uni-slide-down"
                                  href={`/works`}
                                  animation="slideDownLine"
                                >
                                  <span>{t("nav.systems")}</span>
                                </CommonScrollAnimatedLink>
                              </li>
                              <li>
                                <CommonScrollAnimatedLink
                                  className="anim-uni-slide-down"
                                  href={`/services`}
                                  animation="slideDownLine"
                                >
                                  <span>{t("nav.services")}</span>
                                </CommonScrollAnimatedLink>
                              </li>
                              <li>
                                <CommonScrollAnimatedLink
                                  className="anim-uni-slide-down"
                                  href={`/contact`}
                                  animation="slideDownLine"
                                >
                                  <span>{t("nav.contact")}</span>
                                </CommonScrollAnimatedLink>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="col-12 col-md-6 mxd-footer-nav02__item mxd-grid-item">
                        <div className="mxd-footer-nav02__block">
                          <div className="mxd-footer-nav02__title">
                            <CommonScrollAnimated
                              className="footer-data anim-uni-slide-down"
                              as="p"
                              animation="slideDownLine"
                            >
                              <span>/ {t("contact")}</span>
                            </CommonScrollAnimated>
                          </div>
                          <div className="mxd-footer-nav02__list">
                            <ul>
                              <li>
                                <CommonScrollAnimated
                                  className="anim-uni-slide-down"
                                  href={contactMailto}
                                  as="a"
                                  animation="slideDownLine"
                                >
                                  <span>{contactEmail}</span>
                                </CommonScrollAnimated>
                              </li>
                              <li>
                                <CommonScrollAnimated
                                  className="anim-uni-slide-down"
                                  href={contactPhoneHref}
                                  as="a"
                                  animation="slideDownLine"
                                >
                                  <span>{contactPhone}</span>
                                </CommonScrollAnimated>
                              </li>
                              <li>
                                <CommonScrollAnimated
                                  className="anim-uni-slide-down"
                                  as="span"
                                  animation="slideDownLine"
                                >
                                  <span>{contactAddress}</span>
                                </CommonScrollAnimated>
                              </li>
                            </ul>
                          </div>
                        </div>
                        <div className="mxd-footer-nav02__block">
                          <div className="mxd-footer-nav02__title">
                            <CommonScrollAnimated
                              className="footer-data anim-uni-slide-down"
                              as="p"
                              animation="slideDownLine"
                            >
                              <span>/ {t("focus")}</span>
                            </CommonScrollAnimated>
                          </div>
                          <div className="mxd-footer-nav02__list">
                            <ul>
                              <li>
                                <CommonScrollAnimated
                                  className="anim-uni-slide-down"
                                  as="span"
                                  animation="slideDownLine"
                                >
                                  <span>{t("focusItems.web")}</span>
                                </CommonScrollAnimated>
                              </li>
                              <li>
                                <CommonScrollAnimated
                                  className="anim-uni-slide-down"
                                  as="span"
                                  animation="slideDownLine"
                                >
                                  <span>{t("focusItems.mobile")}</span>
                                </CommonScrollAnimated>
                              </li>
                              <li>
                                <CommonScrollAnimated
                                  className="anim-uni-slide-down"
                                  as="span"
                                  animation="slideDownLine"
                                >
                                  <span>{t("focusItems.iot")}</span>
                                </CommonScrollAnimated>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </nav>
              </div>
              <div className="col-12 col-xl-6 mxd-footer__item mxd-grid-item">
                <div className="mxd-footer__socials-list">
                  <div className="container-fluid p-0">
                    <div className="row g-0">
                      <div className="col-12 mxd-footer-nav02__item">
                        <div className="mxd-footer-nav02__block">
                          <div className="mxd-footer-nav02__title">
                            <CommonScrollAnimated
                              className="footer-data anim-uni-slide-down"
                              as="p"
                              animation="slideDownLine"
                            >
                              <span>/ {t("ecosystem")}</span>
                            </CommonScrollAnimated>
                          </div>
                          <div className="mxd-footer-nav02__list">
                            {socialProfiles.map((profile, index) => (
                              <a
                                key={profile.name}
                                className="socials-list__item slide-right-up"
                                href={profile.href}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <CommonScrollAnimated
                                  className="socials-list__divider divider-top anim-uni-clip-in"
                                  as="div"
                                  animation="clipIn"
                                />
                                <div className="socials-list__info">
                                  <CommonScrollAnimated
                                    className="socials-list__number anim-uni-slide-down"
                                    as="div"
                                    animation="slideDownLine"
                                  >
                                    <span>
                                      [{String(index + 1).padStart(2, "0")}]
                                    </span>
                                  </CommonScrollAnimated>
                                  <CommonScrollAnimated
                                    className="socials-list__name anim-uni-slide-down"
                                    as="div"
                                    animation="slideDownLine"
                                  >
                                    <span>{profile.name}</span>
                                  </CommonScrollAnimated>
                                </div>
                                <CommonScrollAnimated
                                  className="socials-list__arrow anim-uni-slide-down"
                                  as="div"
                                  animation="slideDownLine"
                                >
                                  <i>
                                    <svg
                                      version="1.1"
                                      xmlns="http://www.w3.org/2000/svg"
                                      xmlnsXlink="http://www.w3.org/1999/xlink"
                                      x="0px"
                                      y="0px"
                                      viewBox="0 0 18 18"
                                      enableBackground="new 0 0 18 18"
                                      xmlSpace="preserve"
                                    >
                                      <path
                                        d="M18,0v14.4h-3.6V7.2h-3.6V3.6H3.6V0H18z M7.2,10.8h3.6V7.2H7.2C7.2,7.2,7.2,10.8,7.2,10.8z M3.6,14.4h3.6v-3.6H3.6V14.4z
                                M0,18h3.6v-3.6H0V18z"
                                      />
                                    </svg>
                                  </i>
                                </CommonScrollAnimated>
                                <CommonScrollAnimated
                                  className="socials-list__divider divider-bottom anim-uni-clip-in"
                                  as="div"
                                  animation="clipIn"
                                />
                              </a>
                            ))}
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
        {/* Footer Block - Navigation v2 End */}
        {/* Footer Block - Controls Start */}
        <div className="mxd-block">
          <div className="container-fluid p-0">
            <div className="row g-0">
              <div className="col-12 col-xl-6 mxd-footer__item" />
              <div className="col-12 col-xl-6 mxd-footer__item mxd-grid-item">
                <div className="mxd-footer__controls-middle">
                  <CommonScrollAnimated
                    className="anim-uni-slide-down"
                    as="div"
                    animation="slideDownLine"
                  >
                    <FooterBackToTop />
                  </CommonScrollAnimated>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Footer Block - Controls End */}
        {/* Footer Block - Fullwidth Text Start */}
        <div className="mxd-block">
          <div className="mxd-footer__fw-mark mxd-grid-item">
            <div className="fw-mark__wrap">
              <Link
                className="fw-mark__content small justify-content-center caliber-footer-logo"
                href="/"
              >
                <CaliberLogo variant="auto" />
              </Link>
            </div>
          </div>
        </div>
        {/* Footer Block - Fullwidth Text End */}
        {/* Footer Block - Data Start */}
        <div className="mxd-block">
          <div className="mxd-footer__data">
            <div className="container-fluid p-0">
              <div className="row g-0">
                <div className="col-12 col-xl-6 mxd-footer__item mxd-grid-item">
                  <CommonScrollAnimated
                    className="mxd-footer__data-item anim-uni-fade-in"
                    as="div"
                    animation="fadeIn"
                  >
                    <p className="footer-data">
                      <span>{t("copyright")}</span>
                    </p>
                  </CommonScrollAnimated>
                </div>
                <div className="col-12 col-xl-6 mxd-footer__item">
                  <div className="container-fluid p-0">
                    <div className="row g-0">
                      <div className="col-12 col-xl-6 mxd-grid-item">
                        <CommonScrollAnimated
                          className="mxd-footer__data-item anim-uni-fade-in"
                          as="div"
                          animation="fadeIn"
                        >
                          <p className="footer-data">
                            <span>{t("slogan")}</span>
                          </p>
                        </CommonScrollAnimated>
                      </div>
                      <div className="col-12 col-xl-6 mxd-grid-item">
                        <CommonScrollAnimated
                          className="mxd-footer__data-item anim-uni-fade-in justify-end"
                          as="div"
                          animation="fadeIn"
                        >
                          <p className="footer-data">
                            <span>©{new Date().getFullYear()}</span>
                          </p>
                        </CommonScrollAnimated>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Footer Block - Data End */}
      </div>
    </BlurSection>
  );
}
