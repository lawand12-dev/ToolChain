type StatusTone = "success" | "warning" | "danger" | "info" | "neutral";

const TONE_MAP: Record<string, { tone: StatusTone; label: string }> = {
  verified: { tone: "success", label: "Verified" },
  active: { tone: "success", label: "Active" },
  partially_verified: { tone: "info", label: "Partially verified" },
  maintenance: { tone: "info", label: "Maintenance" },
  experimental: { tone: "warning", label: "Experimental" },
  stale: { tone: "warning", label: "Stale" },
  unverified: { tone: "warning", label: "Unverified" },
  deprecated: { tone: "danger", label: "Deprecated" },
  disputed: { tone: "danger", label: "Disputed" },
  archived: { tone: "danger", label: "Archived" },
  discontinued: { tone: "danger", label: "Discontinued" },
  unavailable: { tone: "danger", label: "Unavailable" },
};

const TONE_TEXT: Record<StatusTone, string> = {
  success: "text-[var(--color-success)]",
  warning: "text-[var(--color-warning)]",
  danger: "text-[var(--color-danger)]",
  info: "text-[var(--color-info)]",
  neutral: "text-[var(--color-text-muted)]",
};

function StatusIcon({ tone }: { tone: StatusTone }) {
  if (tone === "success") {
    return (
      <svg
        aria-hidden="true"
        width="12"
        height="12"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="shrink-0"
      >
        <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
      </svg>
    );
  }
  if (tone === "warning" || tone === "danger") {
    return (
      <svg
        aria-hidden="true"
        width="12"
        height="12"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="shrink-0"
      >
        <path d="M8 2.5 14 13H2L8 2.5Z" />
        <path d="M8 6.5v2.75M8 11.25h.01" />
      </svg>
    );
  }
  return (
    <svg
      aria-hidden="true"
      width="12"
      height="12"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      <circle cx="8" cy="8" r="5.5" />
      <path d="M8 7.5v3M8 5.25h.01" />
    </svg>
  );
}

/** Accessible status badge combining icon + explicit text label (never color alone). */
export function StatusBadge({ status }: { status?: string | null }) {
  const key = (status ?? "unknown").toLowerCase();
  const mapped = TONE_MAP[key] ?? { tone: "neutral" as StatusTone, label: status ?? "Unknown" };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-2 py-0.5 font-mono text-xs font-medium ${TONE_TEXT[mapped.tone]}`}
    >
      <StatusIcon tone={mapped.tone} />
      <span>{mapped.label}</span>
    </span>
  );
}
