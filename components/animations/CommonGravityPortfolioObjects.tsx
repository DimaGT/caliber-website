"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import {
  CommonGravityContainer,
  CommonGravityObject,
} from "@/components/animations/CommonGravitySection";

const ITEMS = [
  {
    type: "logo" as const,
    src: "/img/branded/Logo.png",
    width: 441,
    height: 441,
    alt: "Caliber",
  },
  { type: "label" as const, key: "saas" },
  { type: "label" as const, key: "webPlatform" },
  { type: "label" as const, key: "marketplace", mobile: false },
  {
    type: "image" as const,
    src: "/img/branded/duck.png",
    width: 469,
    height: 600,
    alt: "Caliber gravity object",
  },
  { type: "label" as const, key: "mobileApp" },
  { type: "label" as const, key: "fieldApp", mobile: false },
  { type: "label" as const, key: "customerPortal", mobile: false },
  { type: "label" as const, key: "adminPanel", mobile: false },
  {
    type: "image" as const,
    src: "/img/branded/strawberry.png",
    width: 454,
    height: 600,
    alt: "Caliber gravity object",
  },
  { type: "label" as const, key: "hardware" },
  { type: "label" as const, key: "iotProduct" },
  { type: "label" as const, key: "connectedDevice", mobile: false },
  { type: "label" as const, key: "telemetry", mobile: false },
  {
    type: "image" as const,
    src: "/img/branded/TV.png",
    width: 442,
    height: 570,
    alt: "Caliber gravity object",
  },
  { type: "label" as const, key: "dashboard" },
  { type: "label" as const, key: "analytics" },
  { type: "label" as const, key: "internalTools", mobile: false },
  { type: "label" as const, key: "crm", mobile: false },
  {
    type: "image" as const,
    src: "/img/branded/computer.png",
    width: 431,
    height: 600,
    alt: "Caliber gravity object",
  },
  { type: "label" as const, key: "aiProduct" },
  { type: "label" as const, key: "automation" },
  { type: "label" as const, key: "assistant", mobile: false },
  { type: "label" as const, key: "mvp" },
  {
    type: "image" as const,
    src: "/img/branded/cosmo.png",
    width: 400,
    height: 521,
    alt: "Caliber gravity object",
  },
  { type: "label" as const, key: "platform" },
  { type: "label" as const, key: "enterprise" },
  { type: "label" as const, key: "whiteLabel", mobile: false },
  { type: "label" as const, key: "controlPanel", mobile: false },
  {
    type: "image" as const,
    src: "/img/branded/unicorn.png",
    width: 400,
    height: 520,
    alt: "Caliber gravity object",
  },
  { type: "label" as const, key: "integrations" },
  { type: "label" as const, key: "booking", mobile: false },
  { type: "label" as const, key: "operations", mobile: false },
  { type: "label" as const, key: "partnership" },
] as const;

export default function CommonGravityPortfolioObjects() {
  const t = useTranslations("home.cta.chips");

  return (
    <CommonGravityContainer>
      <div className="mxd-promo__objects object-container">
        {ITEMS.map((item, index) => (
          <CommonGravityObject
            key={item.type === "label" ? item.key : item.src}
            index={index}
          >
            {item.type === "label" ? (
              <div
                className={[
                  "object object-permanent",
                  "mobile" in item && item.mobile === false
                    ? "caliber-gravity-chip--desktop"
                    : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <p>{t(item.key)}</p>
              </div>
            ) : (
              <div
                className={
                  item.type === "logo"
                    ? "object object-image object-logo"
                    : "object object-image"
                }
              >
                <Image
                  alt={item.alt}
                  src={item.src}
                  width={item.width}
                  height={item.height}
                />
              </div>
            )}
          </CommonGravityObject>
        ))}
      </div>
    </CommonGravityContainer>
  );
}
