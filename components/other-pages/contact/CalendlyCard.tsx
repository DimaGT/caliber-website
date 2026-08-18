import TextScramble from "@/components/animations/TextScramble";
import { calendlyUrl } from "@/data/contact";
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function CalendlyCard() {
  const t = useTranslations("contact.calendly");

  return (
    <div className="caliber-calendly-card">
      <Image
        className="caliber-calendly-card__duck mxd-move-slow"
        src="/img/branded/duck.png"
        alt=""
        width={387}
        height={494}
        aria-hidden
      />
      <p className="caliber-calendly-card__title">{t("title")}</p>
      <p className="caliber-calendly-card__text">{t("text")}</p>
      <a
        className="btn btn-line btn-line-default caliber-signal-btn"
        href={calendlyUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <TextScramble className="btn-caption mxd-scramble">
          {t("book")}
        </TextScramble>
      </a>
      <p className="caliber-calendly-card__powered">
        {t("poweredBy")}{" "}
        <span>Calendly</span>
      </p>
    </div>
  );
}
