import { Link } from "@/i18n/navigation";
import type { ReactNode } from "react";

/** Renders insight copy with optional markdown-style internal links: [label](/path). */
export default function InsightRichText({ text }: { text: string }) {
  const linkRe = /\[([^\]]+)\]\((\/[^)\s]+)\)/g;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = linkRe.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const label = match[1]!;
    const href = match[2]!;
    nodes.push(
      <Link key={`insight-link-${key++}`} href={href}>
        {label}
      </Link>,
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return <>{nodes.length ? nodes : text}</>;
}
