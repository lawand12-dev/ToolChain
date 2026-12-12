/**
 * Evidence freshness.
 *
 * Every record states when it was last verified and how long that verification
 * stays valid. Comparing the two is deterministic and tells an agent whether a
 * fact is current or merely the newest thing on disk.
 */
import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";

export type Freshness = {
  last_verified_at: string | null;
  review_interval_days: number | null;
  age_days: number | null;
  stale: boolean;
};

const DAY_MS = 24 * 60 * 60 * 1000;

function parseDate(value: string | null | undefined): number | null {
  if (!value) return null;
  const time = Date.parse(`${value.slice(0, 10)}T00:00:00Z`);
  return Number.isNaN(time) ? null : time;
}

/** Age and staleness of a record's verification against `asOf` (YYYY-MM-DD). */
export function recordFreshness(record: CatalogRecord, asOf: string): Freshness {
  const lastVerified =
    record.verification?.last_verified_at ?? record.lifecycle?.checked_at ?? null;
  const interval = record.verification?.review_interval_days ?? null;
  const verifiedTime = parseDate(lastVerified);
  const asOfTime = parseDate(asOf);
  const ageDays =
    verifiedTime !== null && asOfTime !== null
      ? Math.max(0, Math.round((asOfTime - verifiedTime) / DAY_MS))
      : null;
  return {
    last_verified_at: lastVerified,
    review_interval_days: interval,
    age_days: ageDays,
    stale: ageDays !== null && interval !== null && ageDays > interval,
  };
}
