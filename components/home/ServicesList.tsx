"use client";

import PinnedSection from "@/components/animations/PinnedSection";
import CaliberSectionTitle from "@/components/branding/CaliberSectionTitle";
import { serviceHrefForCard } from "@/data/service-pages";
import { Link } from "@/i18n/navigation";
import type { ServiceCardKey } from "@/types/service-page";
import { useTranslations } from "next-intl";

const services: {
  number: string;
  key: ServiceCardKey;
  image: string;
}[] = [
  {
    number: "[01]",
    key: "web",
    image: "/img/branded/computer.png",
  },
  {
    number: "[02]",
    key: "mobile",
    image: "/img/branded/duck.png",
  },
  {
    number: "[03]",
    key: "hardware",
    image: "/img/branded/TV.png",
  },
  {
    number: "[04]",
    key: "ai",
    image: "/img/branded/strawberry.png",
  },
  {
    number: "[05]",
    key: "partnership",
    image: "/img/branded/unicorn.png",
  },
];

export default function ServicesList() {
  const t = useTranslations("home");
  return (
    <>
      <PinnedSection
        blurSection
        className="mxd-section padding-top-number padding-bottom-default mxd-pinned-scroll-surface mxd-pinned-scroll-surface--2"
      >
        <PinnedSection.Inner>
          <div className="mxd-container grid-l-container">
            <CaliberSectionTitle
              number="S/02"
              href="/services"
              cursorText={t("services.cursor")}
              title={
                <>
                  {t("services.title.line1")}
                  <br />
                  <span className="caliber-signal">
                    {t("services.title.line2")}
                  </span>
                </>
              }
            />
            {/* Block - Services List Start */}
            <div className="mxd-block">
              <div className="mxd-services-list no-marquee">
                {services.map((service) => (
                  <Link
                    key={service.number}
                    className="mxd-services-list__item active-cursor-image-tr"
                    data-cursor-image={service.image}
                    href={serviceHrefForCard(service.key)}
                  >
                    <div className="mxd-services-list__divider top" />
                    <div className="container-fluid px-0 mxd-services-list__inner">
                      <div className="row gx-0">
                        <div className="col-12 col-xl-1 mxd-grid-padding">
                          <div className="mxd-services-list__number">
                            <span className="meta-tag caliber-signal">
                              {service.number}
                            </span>
                          </div>
                        </div>
                        <div className="col-12 col-xl-6 mxd-grid-padding">
                          <div className="mxd-services-list__title">
                            <h3>{t(`services.items.${service.key}.title`)}</h3>
                          </div>
                        </div>
                        <div className="col-12 col-xl-5 mxd-grid-padding">
                          <div className="mxd-services-list__descr">
                            <p className="t-medium">
                              {t(`services.items.${service.key}.description`)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mxd-services-list__divider bottom" />
                  </Link>
                ))}
              </div>
            </div>
            {/* Block - Services List End */}
          </div>
          <PinnedSection.Trigger />
        </PinnedSection.Inner>
      </PinnedSection>
    </>
  );
}
