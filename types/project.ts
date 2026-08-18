export type ProjectStackItem = {
  title: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  coverClassName?: string;
  tags: string[];
};

export type ProjectShowcaseItem = {
  titleLines: [string, string];
  bgImageSrc: string;
  cardImageSrc: string;
  cardImageAlt: string;
  cursorText: string;
  href: string;
  tags: string[];
};

export type LocalizedText = {
  en: string;
  uk: string;
};

export type LocalizedList = {
  en: string[];
  uk: string[];
};

export type WorkProject = {
  id: string;
  url: string;
  title: LocalizedText;
  titleLines: {
    en: [string, string];
    uk: [string, string];
  };
  description: LocalizedText;
  tags: LocalizedList;
  niche: LocalizedText;
  year: number;
  month: number;
  image: {
    src: string;
    width: number;
    height: number;
    gallery: string[];
  };
  cursorImage: string;
};
