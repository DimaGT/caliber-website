import { Link } from "@/i18n/navigation";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type ProjectAnchorProps = {
  href: string;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<"a">, "href">;

function isExternalHref(href: string): boolean {
  return /^https?:\/\//.test(href);
}

export default function ProjectAnchor({
  href,
  children,
  ...rest
}: ProjectAnchorProps) {
  if (isExternalHref(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}
