import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { describe, expect, it } from "vitest";
import { recordFreshness } from "./freshness";
import { makeTestRecord } from "./make-test-record";

describe("record freshness", () => {
  const base = makeTestRecord({
    verification: {
      status: "verified",
      last_verified_at: "2026-01-01",
      review_interval_days: 90,
    },
  });

  it("computes age and staleness against a fixed date", () => {
    expect(recordFreshness(base, "2026-02-01")).toMatchObject({
      last_verified_at: "2026-01-01",
      review_interval_days: 90,
      age_days: 31,
      stale: false,
    });
    expect(recordFreshness(base, "2026-05-01").stale).toBe(true);
  });

  it("degrades honestly without dates or an interval", () => {
    const noDate = makeTestRecord({ lifecycle: { status: "active", checked_at: "" } });
    expect(recordFreshness(noDate, "2026-05-01")).toMatchObject({
      age_days: null,
      stale: false,
    });
    const noInterval = {
      ...base,
      verification: { status: "verified", last_verified_at: "2020-01-01" },
    } as CatalogRecord;
    expect(recordFreshness(noInterval, "2026-05-01")).toMatchObject({
      review_interval_days: null,
      stale: false,
    });
  });
});
