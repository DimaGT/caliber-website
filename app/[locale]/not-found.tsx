import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import NotFound from "@/components/other-pages/404/NotFound";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("notFound.meta");
  return {
    title: t("title"),
    description: t("description"),
    robots: { index: false, follow: false },
  };
}

export default function NotFoundPage() {
  return <NotFound />;
}
