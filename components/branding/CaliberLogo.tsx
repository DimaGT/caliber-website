import Image from "next/image";

type CaliberLogoProps = {
  /** "auto" follows html[color-scheme]: black on light, white on dark.
   *  "menu" is white over the desktop video; below 1200px it follows the inverted panel. */
  variant?: "black" | "white" | "auto" | "menu";
  className?: string;
  priority?: boolean;
};

const LOGO = {
  black: {
    src: "/img/branded/logo-black.svg",
    width: 1301,
    height: 180,
  },
  white: {
    src: "/img/branded/logo-white.svg",
    width: 510,
    height: 70,
  },
} as const;

function logoClassName(className?: string, themeClass?: string) {
  return ["caliber-logo", themeClass, className].filter(Boolean).join(" ");
}

export default function CaliberLogo({
  variant = "black",
  className,
  priority = false,
}: CaliberLogoProps) {
  if (variant === "auto" || variant === "menu") {
    const inkClass =
      variant === "menu" ? "caliber-logo--menu-ink" : "caliber-logo--for-light";
    const whiteClass =
      variant === "menu" ? "caliber-logo--menu-white" : "caliber-logo--for-dark";

    return (
      <>
        <Image
          src={LOGO.black.src}
          alt="Caliber Systems"
          width={LOGO.black.width}
          height={LOGO.black.height}
          className={logoClassName(className, inkClass)}
          priority={priority}
        />
        <Image
          src={LOGO.white.src}
          alt=""
          width={LOGO.white.width}
          height={LOGO.white.height}
          className={logoClassName(className, whiteClass)}
          aria-hidden
          priority={priority}
        />
      </>
    );
  }

  const logo = LOGO[variant];

  return (
    <Image
      src={logo.src}
      alt="Caliber Systems"
      width={logo.width}
      height={logo.height}
      className={logoClassName(className)}
      priority={priority}
    />
  );
}
