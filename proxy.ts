import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Match all pathnames except for
  // - /api, /_next, /_vercel
  // - paths containing a dot (e.g. favicon.ico, /video/*.mp4)
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
