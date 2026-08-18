import localFont from "next/font/local";

/** Voice · Sans — IBM Plex Sans 400 / 500. Display, headings, body, navigation. */
export const ibmPlexSans = localFont({
  src: [
    {
      path: "../public/fonts/IBM_Plex_Sans/static/IBMPlexSans-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/IBM_Plex_Sans/static/IBMPlexSans-Medium.ttf",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

/** Voice · Mono — IBM Plex Mono 400. Captions, code, metadata. */
export const ibmPlexMono = localFont({
  src: [
    {
      path: "../public/fonts/IBM_Plex_Mono/IBMPlexMono-Regular.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});
