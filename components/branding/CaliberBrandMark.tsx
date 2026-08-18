import Image from "next/image";

type CaliberBrandMarkProps = {
  variant?: "rectangle" | "double-rectangle";
  size?: number;
  className?: string;
};

const MARK_SRC = {
  rectangle: "/img/branded/rectangle.svg",
  "double-rectangle": "/img/branded/double-rectangle.svg",
} as const;

const MARK_VIEWBOX = {
  rectangle: { width: 30, height: 30 },
  "double-rectangle": { width: 60, height: 60 },
} as const;

export default function CaliberBrandMark({
  variant = "rectangle",
  size,
  className,
}: CaliberBrandMarkProps) {
  const viewBox = MARK_VIEWBOX[variant];
  const dimension = size ?? (variant === "double-rectangle" ? 48 : 30);

  return (
    <span
      className={["caliber-brand-mark", className].filter(Boolean).join(" ")}
      aria-hidden="true"
    >
      <Image
        src={MARK_SRC[variant]}
        alt=""
        width={viewBox.width}
        height={viewBox.height}
        style={{ width: dimension, height: dimension }}
      />
    </span>
  );
}
