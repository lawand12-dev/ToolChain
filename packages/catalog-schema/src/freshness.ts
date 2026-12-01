import type { CatalogRecord } from "./types.js";

/** Days between two ISO dates (YYYY-MM-DD). Returns null if unparseable. */
export function daysBetween(fromIso: string, toIso: string): number | null {
  const a = Date.parse(fromIso);
  const b = Date.parse(toIso);
  if (Number.isNaN(a) || Number.isNaN(b)) return null;
  return Math.round((b - a) / 86_400_000);
}

export type FreshnessIssue = {
  resource_id: string;
  kind: "stale_evidence" | "stale_lifecycle" | "deprecated" | "missing_checked_at";
  detail: string;
  age_days?: number;
};

/**
 * Evidence-first freshness audit. Finds evidence/lifecycle that needs re-checking.
 * `today` is injectable for testing.
 */
export function checkFreshness(
  records: CatalogRecord[],
  today: string,
  maxEvidenceAgeDays = 180,
  maxLifecycleAgeDays = 365,
): FreshnessIssue[] {
  const issues: FreshnessIssue[] = [];

  for (const r of records) {
    // lifecycle
    const lcAge = daysBetween(r.lifecycle.checked_at, today);
    if (lcAge === null) {
      issues.push({
        resource_id: r.id,
        kind: "missing_checked_at",
        detail: "lifecycle.checked_at unparseable",
      });
    } else if (lcAge > maxLifecycleAgeDays) {
      issues.push({
        resource_id: r.id,
        kind: "stale_lifecycle",
        detail: `lifecycle checked ${lcAge} days ago`,
        age_days: lcAge,
      });
    }

    if (r.lifecycle.status === "deprecated" || r.lifecycle.status === "unavailable") {
      issues.push({
        resource_id: r.id,
        kind: "deprecated",
        detail: `lifecycle status: ${r.lifecycle.status}`,
      });
    }

    // evidence
    for (const ev of r.evidence) {
      const evAge = daysBetween(ev.observed_at, today);
      if (evAge !== null && evAge > maxEvidenceAgeDays) {
        issues.push({
          resource_id: r.id,
          kind: "stale_evidence",
          detail: `${ev.id} observed ${evAge} days ago (${ev.source_url})`,
          age_days: evAge,
        });
      }
    }
  }

  issues.sort((a, b) => a.resource_id.localeCompare(b.resource_id) || a.kind.localeCompare(b.kind));
  return issues;
}
