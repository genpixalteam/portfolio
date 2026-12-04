interface GenPixelLogoProps {
  variant?: "light" | "dark";
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
}

export function GenPixelLogo({
  variant = "light",
  showWordmark = true,
  size = "md",
}: GenPixelLogoProps) {
  const outerPrimary = variant === "light" ? "#141916" : "#F4F6F4";
  const outerSecondary = variant === "light" ? "#1F2622" : "#DCE2DE";

  const iconSize =
    size === "sm" ? "h-8 w-8" : size === "lg" ? "h-11 w-11" : "h-10 w-10";
  const textSize =
    size === "sm" ? "text-lg" : size === "lg" ? "text-2xl" : "text-xl";

  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        viewBox="0 0 100 112"
        fill="none"
        aria-hidden="true"
        className={`${iconSize} shrink-0`}
      >
        {/* Emerald Inner Facets */}
        <polygon points="26,42 48,29 48,57 26,70" fill="#10B981" />
        <polygon points="48,29 74,42 50,56 48,57" fill="#059669" />
        {/* Outer Isometric G Frame */}
        <polygon
          points="50,10 90,33 74,42 50,28 26,42 10,33"
          fill={outerSecondary}
        />
        <polygon points="10,33 26,42 26,70 10,79" fill={outerPrimary} />
        <polygon points="10,79 26,70 50,84 50,102" fill={outerPrimary} />
        <polygon
          points="50,102 50,84 74,70 90,79"
          fill={outerSecondary}
        />
        <polygon
          points="50,56 74,42 90,51 90,79 74,70 74,56"
          fill={outerPrimary}
        />
      </svg>
      {showWordmark && (
        <span
          className={`${textSize} font-bold tracking-tight ${
            variant === "light" ? "text-ink" : "text-ink-on-dark"
          }`}
        >
          Genpixel
        </span>
      )}
    </span>
  );
}
