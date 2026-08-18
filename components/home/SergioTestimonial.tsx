"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { CommonScrollAnimated } from "@/components/animations/CommonScrollAnimated";
import TextScramble from "@/components/animations/TextScramble";
import YoutubeShortDialog, {
  PlayIcon,
} from "@/components/home/YoutubeShortDialog";

export default function SergioTestimonial() {
  const t = useTranslations("home");

  return (
    <YoutubeShortDialog
      title={t("testimonials.playAria")}
      closeAria={t("testimonials.closeVideo")}
    >
      {(open) => (
        <>
          <div className="mxd-testimonials-card caliber-testimonial-card">
            <div className="mxd-testimonials-card__controls">
              <div className="mxd-testimonials-card__quote">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  version="1.1"
                  viewBox="0 0 4.4 3.3"
                >
                  <path d="M1.1,1.1v2.2H0V1.1h1.1ZM1.1,1.1V0h1.1v1.1h-1.1ZM3.3,1.1v2.2h-1.1V1.1h1.1ZM4.4,0v1.1h-1.1V0h1.1Z" />
                </svg>
              </div>
              <div className="mxd-testimonials-card__btngroup">
                <button
                  type="button"
                  className="btn btn-line-icon btn-line-icon-small btn-line-default slide-right"
                  onClick={open}
                  aria-label={t("testimonials.playAria")}
                >
                  <TextScramble className="btn-caption mxd-scramble">
                    {t("testimonials.play")}
                  </TextScramble>
                  <i>
                    <PlayIcon />
                  </i>
                </button>
              </div>
            </div>
            <div className="mxd-testimonials-card__content">
              <p className="mxd-testimonials-card__descr">
                {t("testimonials.items.1.quote.part1")}{" "}
                <span>{t("testimonials.items.1.quote.part2")}</span>
              </p>
            </div>
            <div className="mxd-testimonials-card__author">
              <button
                type="button"
                className="mxd-testimonials-card__photo caliber-testimonial-play-photo"
                onClick={open}
                aria-label={t("testimonials.playAria")}
              >
                <Image
                  alt={t("testimonials.items.1.imageAlt")}
                  src="/img/avatars/sergio.png"
                  width={300}
                  height={300}
                />
                <span className="caliber-testimonial-play-photo__icon" aria-hidden>
                  <PlayIcon />
                </span>
              </button>
              <div className="mxd-testimonials-card__data">
                <p className="mxd-testimonials-card__name">
                  {t("testimonials.items.1.name")}
                </p>
                <p className="mxd-testimonials-card__position">
                  {t("testimonials.items.1.role")}{" "}
                  <TextScramble className="mxd-scramble">
                    {t("testimonials.items.1.company")}
                  </TextScramble>
                </p>
              </div>
            </div>
          </div>
          <div className="mxd-testimonials-image justify-end has-padding-top">
            <CommonScrollAnimated
              className="mxd-testimonials-image__wrap mxd-clip-image caliber-testimonial-video-thumb"
              as="div"
              animation="clipImage"
            >
              <Image
                alt={t("testimonials.items.1.imageAlt")}
                src="/img/avatars/sergio.png"
                width={800}
                height={800}
              />
              <button
                type="button"
                className="caliber-testimonial-video-thumb__play"
                onClick={open}
                aria-label={t("testimonials.playAria")}
              >
                <PlayIcon />
              </button>
            </CommonScrollAnimated>
          </div>
        </>
      )}
    </YoutubeShortDialog>
  );
}
