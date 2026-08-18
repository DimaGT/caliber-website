import type { MenuLinkItem } from "@/types/menu";
import { insightLinks, pageLinks, worksLinks } from "@/data/menu";

export type Footer1NavBlock = {
  title: string;
  links: MenuLinkItem[];
};

export type Footer1NavColumn = {
  className: string;
  blocks: Footer1NavBlock[];
};

export const footer1NavColumns: Footer1NavColumn[] = [
  {
    className: "col-12 col-md-4 mxd-grid-item",
    blocks: [{ title: "/ Pages", links: pageLinks }],
  },
  {
    className: "col-12 col-md-4 mxd-grid-item",
    blocks: [
      { title: "/ Works", links: worksLinks },
      { title: "/ Insights", links: insightLinks },
    ],
  },
];

export type Footer1BackgroundImage = {
  wrapperClass: string;
  src: string;
  width: number;
  height: number;
  alt: string;
};

export const footer1BackgroundImages: Footer1BackgroundImage[] = [
  {
    wrapperClass: "footer-background__img1",
    src: "/img/demo/clouds-01.webp",
    width: 1400,
    height: 469,
    alt: "Footer background",
  },
  {
    wrapperClass: "footer-background__img2",
    src: "/img/demo/clouds-02.webp",
    width: 1200,
    height: 401,
    alt: "Footer background",
  },
];

export const footer1ForegroundImages: Footer1BackgroundImage[] = [
  {
    wrapperClass: "footer-foreground__img1",
    src: "/img/demo/clouds-03.webp",
    width: 1200,
    height: 374,
    alt: "Footer foreground",
  },
];
