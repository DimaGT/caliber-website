type CaliberAnimatedGradientProps = {
  className?: string;
};
//   "linear-gradient(180deg, #FFA12E 0%, #FF3B00 100%)";

const CTA_PLATE_GRADIENT =
  "linear-gradient(180deg, #FFA12E 0%, #FF3B00 10%, #FF0000 20%, #0f0f0f 100%)";

const CTA_PLATE_GRADIENT_WHITE =
  "linear-gradient(135deg, #FFA12E 0%, #FF3B00 75%, #FF0000 100%)";

export default function CaliberAnimatedGradient({
  className,
}: CaliberAnimatedGradientProps) {
  return (
    <div
      className={["caliber-plate-gradient", className].filter(Boolean).join(" ")}
      style={
        {
          "--caliber-plate-gradient-light": CTA_PLATE_GRADIENT_WHITE,
          "--caliber-plate-gradient-dark": CTA_PLATE_GRADIENT,
        } as React.CSSProperties
      }
      aria-hidden="true"
    />
  );
}
