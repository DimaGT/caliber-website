"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { useRef } from "react";
import CaliberLogo from "@/components/branding/CaliberLogo";
import { useLenis } from "@/components/common/LenisContext";
import { useHeaderOverDarkHero } from "@/hooks/useHeaderOverDarkHero";
import { useHeaderScrollHidden } from "@/hooks/useHeaderScrollHidden";
import CommonLoadAnimation, {
  CommonLoadFade,
} from "@/components/animations/CommonLoadAnimation";

export default function Header1() {
  const headerRef = useRef<HTMLElement>(null);
  const lenis = useLenis();
  useHeaderScrollHidden(headerRef, lenis);
  const pathname = usePathname();
  const isPermanentRoute =
    pathname === "/services" || pathname === "/insights";
  const isOverDarkHero = useHeaderOverDarkHero(pathname, lenis);
  const useLightHeader = isPermanentRoute || isOverDarkHero;
  return (
    <CommonLoadAnimation>
      <header
        id="header"
        ref={headerRef}
        className={`mxd-header ${useLightHeader ? "mxd-header-permanent" : ""}`}
      >
        <CommonLoadFade index={0}>
          <div className="mxd-header__logo loading-fade">
            <Link className="mxd-logo" href={`/`}>
              <CaliberLogo
                variant={useLightHeader ? "white" : "auto"}
                className="mxd-logo__image"
                priority
              />
            </Link>
          </div>
        </CommonLoadFade>
      </header>
    </CommonLoadAnimation>
  );
}
