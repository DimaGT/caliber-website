type IconProps = {
  className?: string;
};

const svgProps = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 32",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true as const,
};

export function CrosshairIcon({ className }: IconProps) {
  return (
    <svg {...svgProps} className={className}>
      <circle cx="16" cy="16" r="10" />
      <circle cx="16" cy="16" r="3" />
      <path d="M16 2v6M16 24v6M2 16h6M24 16h6" />
    </svg>
  );
}

export function BezierCurveIcon({ className }: IconProps) {
  return (
    <svg {...svgProps} className={className}>
      <circle cx="6" cy="24" r="2.25" />
      <circle cx="26" cy="24" r="2.25" />
      <circle cx="16" cy="7" r="2.25" />
      <path d="M6 24C8 12 24 12 26 24" />
      <path d="M6 24 16 7 26 24" opacity="0.35" />
    </svg>
  );
}

export function CubeIcon({ className }: IconProps) {
  return (
    <svg {...svgProps} className={className}>
      <path d="M16 4 28 11v10L16 28 4 21V11Z" />
      <path d="M16 4v24M4 11l12 7 12-7" />
    </svg>
  );
}

export function SmileyWinkIcon({ className }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M16 2a14 14 0 1 0 0 28 14 14 0 0 0 0-28Zm-4.75 11.25a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5Zm10.5.35h-5a1 1 0 1 1 0-2h5a1 1 0 1 1 0 2ZM16 23.5c-3.2 0-6-1.7-7.5-4.3h2.15c1.15 1.7 3.1 2.8 5.35 2.8s4.2-1.1 5.35-2.8H23.5c-1.5 2.6-4.3 4.3-7.5 4.3Z" />
    </svg>
  );
}
