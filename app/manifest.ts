import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/i18n/metadata";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "Caliber",
    description: "Custom software for web, mobile, hardware and AI.",
    start_url: "/",
    display: "standalone",
    background_color: "#0f0f0f",
    theme_color: "#e23b00",
    icons: [
      {
        src: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
