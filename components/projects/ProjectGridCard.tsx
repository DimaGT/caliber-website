"use client";

import { CommonCardBatchAnimated } from "@/components/animations/CommonScrollAnimated";
import MxdImgAnim from "@/components/animations/MxdImgAnim";
import TextScramble from "@/components/animations/TextScramble";
import ProjectAnchor from "@/components/projects/ProjectAnchor";
import { pickLocalized } from "@/data/works-projects";
import type { WorkProject } from "@/types/project";
import Image from "next/image";
import { useLocale } from "next-intl";

type ProjectGridCardProps = {
  project: WorkProject;
  cursorText: string;
  columns?: 2 | 3;
  className?: string;
};

export default function ProjectGridCard({
  project,
  cursorText,
  columns = 3,
  className = "col-12 col-md-6 col-xl-4 mxd-project-item animate-card-3",
}: ProjectGridCardProps) {
  const locale = useLocale();
  const title = pickLocalized(project.title, locale);
  const tags = pickLocalized(project.tags, locale);
  const { src, width, height, gallery } = project.image;

  return (
    <CommonCardBatchAnimated className={className} as="div" columns={columns}>
      <ProjectAnchor
        className="mxd-project-item__media active-cursor-permanent"
        data-cursor-text={cursorText}
        href={project.url}
      >
        <MxdImgAnim
          main={
            <Image alt={title} src={src} width={width} height={height} />
          }
          absolutes={gallery.map((gallerySrc) => (
            <Image
              key={gallerySrc}
              alt={title}
              src={gallerySrc}
              width={width}
              height={height}
            />
          ))}
        />
      </ProjectAnchor>
      <div className="mxd-project-item__caption">
        <div className="mxd-project-item__name">
          <ProjectAnchor className="project-name-s" href={project.url}>
            {title}
          </ProjectAnchor>
        </div>
        <div className="mxd-project-item__tags">
          {tags.map((tag) => (
            <TextScramble
              key={tag}
              className="tag tag-s tag-medium mxd-scramble"
            >
              {tag}
            </TextScramble>
          ))}
        </div>
      </div>
    </CommonCardBatchAnimated>
  );
}
