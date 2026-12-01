export type LogoVariant = "horizontal" | "mark" | "full";

type BrandLogoProps = {
  theme: "light" | "dark";
  variant?: LogoVariant;
  className?: string;
};

const DIMENSIONS: Record<LogoVariant, { width: number; height: number; alt: string }> = {
  horizontal: { width: 136, height: 28, alt: "ToolChain" },
  mark: { width: 28, height: 28, alt: "ToolChain mark" },
  full: { width: 220, height: 147, alt: "ToolChain - Engineering Intelligence Infrastructure" },
};

/** Renders the monochrome ToolChain brand asset matched to the active light or dark theme. */
export function BrandLogo({ theme, variant = "horizontal", className = "" }: BrandLogoProps) {
  const mode = theme === "light" ? "light" : "dark";
  const src = `/brand/logo-${variant}-${mode}.png`;
  const dims = DIMENSIONS[variant];
  return (
    <img
      src={src}
      alt={dims.alt}
      width={dims.width}
      height={dims.height}
      decoding="async"
      className={`block shrink-0 object-contain ${className}`}
    />
  );
}
