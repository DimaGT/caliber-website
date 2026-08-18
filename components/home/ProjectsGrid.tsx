"use client";

import {
  CommonScrollAnimated,
  CommonScrollAnimatedLink,
} from "@/components/animations/CommonScrollAnimated";
import PinnedSection from "@/components/animations/PinnedSection";
import TextScramble from "@/components/animations/TextScramble";
import CaliberSectionTitle from "@/components/branding/CaliberSectionTitle";
import ProjectGridCard from "@/components/projects/ProjectGridCard";
import { getAllWorks, getFeaturedWorks } from "@/data/works-projects";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export default function ProjectsGrid() {
  const t = useTranslations("home");
  const projects = getFeaturedWorks();
  const archiveCount = String(getAllWorks().length).padStart(2, "0");

  return (
    <>
      <PinnedSection
        blurSection
        pinOnScroll={false}
        className="mxd-section padding-top-number padding-bottom-default mxd-pinned-scroll-surface mxd-pinned-scroll-surface--3"
      >
        <PinnedSection.Inner>
          <div className="mxd-container grid-l-container">
            <CaliberSectionTitle
              number="W/03"
              href="/works"
              cursorText={t("projects.cursor")}
              title={
                <>
                  {t("projects.title.line1")}
                  <br />
                  <span className="caliber-signal">
                    {t("projects.title.line2")}
                  </span>
                </>
              }
            />
            {/* Block - Projects Grid x3 Showcase Start */}
            <div className="mxd-block">
              <div className="mxd-projects-grid">
                <div className="container-fluid p-0">
                  <div className="row g-0 mxd-projects-grid__gallery">
                    {projects.map((project) => (
                      <ProjectGridCard
                        key={project.id}
                        project={project}
                        cursorText={t("projects.viewSystem")}
                      />
                    ))}
                  </div>
                  <div className="row g-0">
                    {/* all projects link */}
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
                                  href={`/works`}
                                >
                                  <TextScramble className="btn-caption mxd-scramble">
                                    {t("projects.viewAll")}
                                  </TextScramble>
                                </Link>
                              </CommonScrollAnimated>
                              <CommonScrollAnimatedLink
                                className="caliber-works-archive active-cursor-permanent anim-uni-in-up"
                                href={`/works`}
                                animation="inUp"
                                data-cursor-text={t("projects.allSystemsCursor")}
                              >
                                <span className="caliber-works-archive__meta">
                                  <TextScramble className="caliber-works-archive__index mxd-scramble">
                                    W/03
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
                                    {t("projects.archive")}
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
            {/* Block - Projects Grid x3 Showcase End */}
          </div>
          <PinnedSection.Trigger />
        </PinnedSection.Inner>
      </PinnedSection>
    </>
  );
}
