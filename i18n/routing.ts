import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "uk"],
  defaultLocale: "en",
  // English stays at "/", Ukrainian lives under "/uk"
  localePrefix: "as-needed",
});
