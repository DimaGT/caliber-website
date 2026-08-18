import type { LocalizedList, LocalizedText, WorkProject } from "@/types/project";
import worksProjectsJson from "./works-projects.json";

/** First N projects from the JSON appear on the landing page. */
export const FEATURED_WORKS_COUNT = 6;

export const worksProjects = worksProjectsJson as unknown as WorkProject[];

export function getFeaturedWorks(): WorkProject[] {
  return worksProjects.slice(0, FEATURED_WORKS_COUNT);
}

export function getAllWorks(): WorkProject[] {
  return worksProjects;
}

export function pickLocalized<T>(
  value: LocalizedText | LocalizedList | { en: T; uk: T },
  locale: string,
): T {
  return (locale === "uk" ? value.uk : value.en) as T;
}

const MONTHS_EN = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

const MONTHS_UK = [
  "Січень",
  "Лютий",
  "Березень",
  "Квітень",
  "Травень",
  "Червень",
  "Липень",
  "Серпень",
  "Вересень",
  "Жовтень",
  "Листопад",
  "Грудень",
] as const;

export function getWorkMonthLabel(month: number, locale: string): string {
  const months = locale === "uk" ? MONTHS_UK : MONTHS_EN;
  return months[month - 1] ?? "";
}
