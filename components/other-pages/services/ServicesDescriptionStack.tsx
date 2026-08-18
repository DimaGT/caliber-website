"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import TextScramble from "@/components/animations/TextScramble";
import CommonServicesStack, {
  ServicesStackSlot,
} from "@/components/animations/CommonServicesStack";

const STACK_SERVICES = [
  {
    key: "web",
    image: "/img/avatars/AVATAR_2.png",
    width: 800,
    height: 800,
  },
  {
    key: "mobile",
    image: "/img/avatars/AVATAR.8.png",
    width: 800,
    height: 800,
  },
  {
    key: "hardware",
    image: "/img/avatars/AVATAR.6.png",
    width: 800,
    height: 800,
  },
  {
    key: "ai",
    image: "/img/avatars/AVATAR.png",
    width: 800,
    height: 800,
  },
  {
    key: "partnership",
    image: "/img/avatars/AVATAR_3.png",
    width: 800,
    height: 800,
  },
] as const;

function Tag({ children }: { children: string }) {
  return (
    <TextScramble className="tag tag-s-mobile mxd-scramble">
      {children}
    </TextScramble>
  );
}

function ServiceCard({
  serviceKey,
  image,
  width,
  height,
  index,
}: {
  serviceKey: (typeof STACK_SERVICES)[number]["key"];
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
              <ServicesStackSlot part="descr" index={index}>
                <div className="t-bold t-large services-card__descr">
                  {t(`${prefix}.descr1`)}{" "}
                  <span>{t(`${prefix}.descr2`)}</span>
                </div>
              </ServicesStackSlot>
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
