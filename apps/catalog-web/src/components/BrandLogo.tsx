export type LogoVariant = "horizontal" | "mark" | "full";

type BrandLogoProps = {
  theme: "light" | "dark";
  variant?: LogoVariant;
  className?: string;
  priority?: boolean;
};

const DIMENSIONS: Record<LogoVariant, { width: number; height: number; alt: string }> = {
  horizontal: { width: 136, height: 28, alt: "ToolChain" },
  mark: { width: 28, height: 28, alt: "ToolChain mark" },
  full: { width: 220, height: 147, alt: "ToolChain - Engineering Intelligence Infrastructure" },
};

/** Renders the monochrome ToolChain brand asset as retina WebP with PNG fallback. */
export function BrandLogo({
  theme,
  variant = "horizontal",
  className = "",
  priority = false,
}: BrandLogoProps) {
  const mode = theme === "light" ? "light" : "dark";
  const webpSrc = `/brand/logo-${variant}-${mode}.webp`;
  const pngSrc = `/brand/logo-${variant}-${mode}.png`;
  const dims = DIMENSIONS[variant];
  return (
    <picture className="block shrink-0">
      <source srcSet={webpSrc} type="image/webp" />
      <img
        src={pngSrc}
        alt={dims.alt}
        width={dims.width}
        height={dims.height}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : undefined}
        className={`block shrink-0 object-contain ${className}`}
      />
    </picture>
  );
}
