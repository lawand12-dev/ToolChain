import { useState } from "react";

type ResourceIconProps = {
  name: string;
  iconUrl?: string | null;
  iconMode?: "light" | "dark" | "opaque" | null;
  size?: "sm" | "md" | "lg";
  provenanceLabel?: string | null;
};

const SIZE_MAP = {
  sm: { box: "h-7 w-7 rounded-md p-1", img: 20, text: "text-[10px]" },
  md: { box: "h-9 w-9 rounded-lg p-1.5", img: 24, text: "text-xs" },
  lg: { box: "h-12 w-12 rounded-xl p-2", img: 32, text: "text-sm" },
} as const;

function getMonogram(name: string): string {
  const clean = name.replace(/[^A-Za-z0-9 ]+/g, " ").trim();
  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0]?.[0] ?? ""}${words[1]?.[0] ?? ""}`.toUpperCase();
  }
  return clean.slice(0, 2).toUpperCase() || "TC";
}

export function ResourceIcon({
  name,
  iconUrl,
  iconMode,
  size = "md",
  provenanceLabel,
}: ResourceIconProps) {
  const [failed, setFailed] = useState(false);
  const spec = SIZE_MAP[size];

  if (!iconUrl || failed) {
    return (
      <span
        aria-hidden="true"
        title={`${name} monogram fallback (no verified brand logo URL)`}
        className={`inline-flex shrink-0 items-center justify-center border border-[var(--color-border)] bg-[var(--color-surface-subtle)] font-mono font-semibold text-[var(--color-text-muted)] ${spec.box} ${spec.text}`}
      >
        {getMonogram(name)}
      </span>
    );
  }

  // Light-mode logos often use dark ink; give them a crisp white tile so they remain legible in dark theme.
  const surfaceClass =
    iconMode === "light"
      ? "border-slate-200/80 bg-white dark:border-slate-700"
      : iconMode === "dark"
        ? "border-slate-700/60 bg-slate-900"
        : "border-[var(--color-border)] bg-[var(--color-surface-subtle)]";

  const tooltip =
    provenanceLabel ??
    (iconUrl.includes("media.brand.dev")
      ? `${name} brand logo verified via context.dev`
      : `${name} brand logo`);

  return (
    <span
      title={tooltip}
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden border ${surfaceClass} ${spec.box}`}
    >
      <img
        src={iconUrl}
        alt=""
        aria-hidden="true"
        width={spec.img}
        height={spec.img}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-contain"
      />
    </span>
  );
}
