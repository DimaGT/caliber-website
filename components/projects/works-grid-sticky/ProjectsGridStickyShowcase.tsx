import BlurSection from "@/components/animations/BlurSection";
import CommonLoadAnimation, {
  CommonLoadFade,
} from "@/components/animations/CommonLoadAnimation";
import ProjectGridCard from "@/components/projects/ProjectGridCard";
import { getAllWorks } from "@/data/works-projects";
import { useTranslations } from "next-intl";

export default function ProjectsGridStickyShowcase() {
  const t = useTranslations("works");
  const projects = getAllWorks();

  return (
    <CommonLoadAnimation>
      <>
        <BlurSection className="mxd-section padding-bottom-projects">
          <div className="mxd-container grid-l-container">
            {/* Block - Projects Grid Sticky Showcase Start */}
            <div className="mxd-block">
              <CommonLoadFade index={0}>
                <div className="mxd-projects-grid loading-fade">
                  <div className="container-fluid p-0">
                    <div className="row g-0 mxd-projects-grid__gallery">
                      {projects.map((project) => (
                        <ProjectGridCard
                          key={project.id}
                          project={project}
                          cursorText={t("showcase.cursor")}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </CommonLoadFade>
            </div>
            {/* Block - Projects Grid Sticky Showcase End */}
          </div>
        </BlurSection>
      </>
    </CommonLoadAnimation>
  );
}
