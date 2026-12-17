"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import TextScramble from "@/components/animations/TextScramble";
import CommonServicesStack, {
  ServicesStackSlot,
} from "@/components/animations/CommonServicesStack";
import { getAllServicePages, serviceHref } from "@/data/service-pages";
import { Link } from "@/i18n/navigation";
import type { ServiceCardKey, ServicePageSlug } from "@/types/service-page";

const STACK_SERVICES = getAllServicePages().map((page) => ({
  key: page.cardKey,
  slug: page.slug,
  image: page.image,
  width: page.imageWidth,
  height: page.imageHeight,
}));

function Tag({ children }: { children: string }) {
  return (
    <TextScramble className="tag tag-s-mobile mxd-scramble">
      {children}
    </TextScramble>
  );
}

function ServiceCard({
  serviceKey,
  slug,
  image,
  width,
  height,
  index,
}: {
  serviceKey: ServiceCardKey;
  slug: ServicePageSlug;
  image: string;
  width: number;
  height: number;
  index: number;
}) {
  const t = useTranslations("services");
  const prefix = `stack.cards.${serviceKey}` as const;
  const tagsA = (["1", "2", "3", "4"] as const).map((n) =>
    t(`${prefix}.tagsA.${n}`),
  );
  const tagsB = (["1", "2", "3"] as const).map((n) => t(`${prefix}.tagsB.${n}`));
  const href = serviceHref(slug);

  return (
    <ServicesStackSlot part="card" index={index}>
      <div className="mxd-stack-services__card">
        <ServicesStackSlot part="wrapper" index={index}>
          <div className="services-card__wrapper">
            <div className="services-card__content">
              <div className="services-card__info">
                <div className="services-card__subtitle">
                  <Tag>{t(`${prefix}.subtitle`)}</Tag>
                </div>
                <div className="services-card__title">
                  <ServicesStackSlot part="title" index={index}>
                    <div className="services-card__title-text">
                      {t(`${prefix}.title`)}
                    </div>
                  </ServicesStackSlot>
                </div>
                <ServicesStackSlot part="tags" index={index}>
                  <div className="services-card__tags">
                    <div className="tags-column">
                      {tagsA.map((label) => (
                        <Tag key={label}>{label}</Tag>
                      ))}
                    </div>
                    <div className="tags-column">
                      {tagsB.map((label) => (
                        <Tag key={label}>{label}</Tag>
                      ))}
                    </div>
                  </div>
                </ServicesStackSlot>
              </div>
              <div className="services-card__bottom">
                <ServicesStackSlot part="descr" index={index}>
                  <div className="t-bold t-large services-card__descr">
                    {t(`${prefix}.descr1`)}{" "}
                    <span>{t(`${prefix}.descr2`)}</span>
                  </div>
                </ServicesStackSlot>
                <div className="services-card__cta">
                  <Link className="btn btn-line btn-line-default" href={href}>
                    <TextScramble className="btn-caption mxd-scramble">
                      {t("stack.learnMore")}
                    </TextScramble>
                  </Link>
                </div>
              </div>
            </div>
            <ServicesStackSlot part="image" index={index}>
              <div className="services-card__image">
                <Image
                  src={image}
                  width={width}
                  height={height}
                  alt={t(`${prefix}.title`)}
                />
                <div className="services-card__cover" />
              </div>
            </ServicesStackSlot>
          </div>
        </ServicesStackSlot>
      </div>
    </ServicesStackSlot>
  );
}

export default function ServicesDescriptionStack() {
  return (
    <div id="services" className="mxd-section">
      <div className="mxd-container fullwidth-container">
        <div className="mxd-block">
          <CommonServicesStack className="mxd-stack-services">
            {STACK_SERVICES.map((service, index) => (
              <ServiceCard
                key={service.key}
                serviceKey={service.key}
                slug={service.slug}
                image={service.image}
                width={service.width}
                height={service.height}
                index={index}
              />
            ))}
          </CommonServicesStack>
        </div>
      </div>
    </div>
  );
}
