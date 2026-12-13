import { describe, expect, it } from "vitest";
import type { FreshnessRecordInput } from "./draft-freshness-stagger";
import {
  addDays,
  buildStaggerDraft,
  classifyTier,
  computePopularity,
  computePopularityBreakdown,
  daysBetween,
  expiryBuckets,
  expiryDateFor,
  lastVerifiedAt,
  MAX_WINDOW_DAYS,
  POPULARITY_THRESHOLD,
  parseCliArgs,
  parseDateOnly,
  proposeInterval,
  stableHash,
  TIER_RANGES,
} from "./draft-freshness-stagger";

function makeRecord(overrides: Record<string, unknown> = {}): FreshnessRecordInput {
  return {
    id: "tech:example",
    kind: "library",
    lifecycle: { status: "active", checked_at: "2026-01-01" },
    links: { documentation: "https://example.com/docs" },
    verification: { last_verified_at: "2026-01-01", review_interval_days: 90 },
    ...overrides,
  } as FreshnessRecordInput;
}

function recordExpiringOn(id: string, expiry: string, asOf: string): FreshnessRecordInput {
  const interval = daysBetween(asOf, expiry) as number;
  return makeRecord({
    id,
    verification: { last_verified_at: asOf, review_interval_days: interval },
  });
}

describe("draft-freshness-stagger dates", () => {
  it("adds days across leap-day, month, and year boundaries", () => {
    expect(addDays("2024-02-26", 7)).toBe("2024-03-04");
    expect(addDays("2024-02-29", 1)).toBe("2024-03-01");
    expect(addDays("2023-02-28", 1)).toBe("2023-03-01");
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2026-01-31", 30)).toBe("2026-03-02");
    expect(daysBetween("2024-02-28", "2024-03-01")).toBe(2);
    expect(daysBetween("2023-02-28", "2023-03-01")).toBe(1);
    expect(daysBetween("2026-12-13", "2026-12-13")).toBe(0);
  });

  it("rejects calendrically invalid dates instead of rolling over", () => {
    expect(parseDateOnly("2024-02-30")).toBeNull();
    expect(parseDateOnly("2023-02-29")).toBeNull();
    expect(parseDateOnly("2026-13-01")).toBeNull();
    expect(parseDateOnly("not-a-date")).toBeNull();
    expect(parseDateOnly(null)).toBeNull();
    // Full-string anchored: trailing garbage / time suffix is rejected.
    expect(parseDateOnly("2026-01-01garbage")).toBeNull();
    expect(parseDateOnly("2026-01-01T00:00:00Z")).toBeNull();
    expect(parseDateOnly("2024-02-29")).not.toBeNull();
    expect(parseDateOnly(" 2024-02-29 ")).not.toBeNull();
    expect(() => addDays("2024-02-30", 1)).toThrow("invalid date");
  });

  it("treats blank last_verified_at as missing and falls back to lifecycle.checked_at", () => {
    const withLifecycle = (lastVerifiedAtValue: unknown): FreshnessRecordInput =>
      makeRecord({
        verification: { last_verified_at: lastVerifiedAtValue, review_interval_days: 90 },
        lifecycle: { status: "active", checked_at: "2026-02-02" },
      });
    expect(lastVerifiedAt(withLifecycle(""))).toBe("2026-02-02");
    expect(lastVerifiedAt(withLifecycle("   "))).toBe("2026-02-02");
    expect(lastVerifiedAt(withLifecycle(null))).toBe("2026-02-02");
    expect(lastVerifiedAt(withLifecycle("2026-01-05"))).toBe("2026-01-05");
    expect(
      lastVerifiedAt(
        makeRecord({
          verification: { last_verified_at: "", review_interval_days: 90 },
          lifecycle: { status: "active", checked_at: "" },
        }),
      ),
    ).toBeNull();
  });

  it("computes expiry as last_verified + interval", () => {
    expect(expiryDateFor("2026-12-12", 180)).toBe("2027-06-10");
    expect(expiryDateFor("2024-02-26", 7)).toBe("2024-03-04");
    expect(expiryDateFor(null, 90)).toBeNull();
    expect(expiryDateFor("2026-01-01", null)).toBeNull();
  });
});

describe("draft-freshness-stagger expiryBuckets", () => {
  it("buckets expiries by aligned 7-day weeks anchored at asOf", () => {
    const asOf = "2024-02-26";
    const records = [
      makeRecord({
        id: "a:leap-eve",
        verification: { last_verified_at: "2024-02-25", review_interval_days: 1 },
      }),
      recordExpiringOn("b:leap-day", "2024-02-29", asOf),
      recordExpiringOn("c:week-two", "2024-03-04", asOf),
      recordExpiringOn("d:week-two-b", "2024-03-10", asOf),
    ];
    const result = expiryBuckets(records, asOf, { windowDays: 365 });
    expect(result.bucketed).toBe(4);
    expect(result.buckets).toHaveLength(53);
    expect(result.buckets[0]).toMatchObject({
      index: 0,
      weekStart: "2024-02-26",
      weekEnd: "2024-03-03",
      count: 2,
    });
    expect(result.buckets[0]?.recordIds).toEqual(["a:leap-eve", "b:leap-day"]);
    expect(result.buckets[1]).toMatchObject({
      index: 1,
      weekStart: "2024-03-04",
      weekEnd: "2024-03-10",
      count: 2,
    });
    expect(result.maxWeekCount).toBe(2);
    expect(result.windowEndExclusive).toBe("2025-02-25");
  });

  it("uses a rolling 7-day window that can span aligned week boundaries", () => {
    const asOf = "2026-01-01";
    const records = [
      recordExpiringOn("r:1", "2026-01-06", asOf),
      recordExpiringOn("r:2", "2026-01-07", asOf),
      recordExpiringOn("r:3", "2026-01-08", asOf),
      recordExpiringOn("r:4", "2026-01-20", asOf),
    ];
    const result = expiryBuckets(records, asOf);
    expect(result.maxWeekCount).toBe(2);
    expect(result.maxRolling7DayCount).toBe(3);
    expect(result.maxRolling7DayWindow).toEqual({
      start: "2026-01-06",
      end: "2026-01-12",
      count: 3,
    });
  });

  it("counts overdue, beyond-window, and skipped records separately", () => {
    const asOf = "2026-06-01";
    const records = [
      makeRecord({
        id: "overdue:1",
        verification: { last_verified_at: "2026-01-01", review_interval_days: 30 },
      }),
      makeRecord({
        id: "beyond:1",
        verification: { last_verified_at: "2026-01-01", review_interval_days: 600 },
      }),
      makeRecord({
        id: "skipped:no-date",
        verification: { last_verified_at: null, review_interval_days: 90 },
        lifecycle: { status: "active", checked_at: null },
      }),
      makeRecord({
        id: "skipped:bad-date",
        verification: { last_verified_at: "2026-02-30", review_interval_days: 90 },
      }),
      makeRecord({
        id: "skipped:no-interval",
        verification: { last_verified_at: "2026-05-01", review_interval_days: null },
      }),
      makeRecord({
        id: "skipped:bad-interval",
        verification: { last_verified_at: "2026-05-01", review_interval_days: 0 },
      }),
      makeRecord({
        id: "in:window",
        verification: { last_verified_at: "2026-05-20", review_interval_days: 30 },
      }),
    ];
    const result = expiryBuckets(records, asOf);
    expect(result.totalRecords).toBe(7);
    expect(result.bucketed).toBe(1);
    expect(result.overdue).toBe(1);
    expect(result.beyondWindow).toBe(1);
    expect(result.skipped).toEqual({
      total: 4,
      missingDate: 1,
      invalidDate: 1,
      missingInterval: 1,
      invalidInterval: 1,
    });
  });

  it("falls back to lifecycle.checked_at and honors interval overrides", () => {
    const fallback = makeRecord({
      id: "fallback:1",
      verification: { last_verified_at: null, review_interval_days: 10 },
      lifecycle: { status: "active", checked_at: "2026-01-01" },
    });
    const before = expiryBuckets([fallback], "2026-01-01");
    expect(before.bucketed).toBe(1);
    expect(before.buckets[1]?.count).toBe(1);

    const clustered = [makeRecord({ id: "x:1" }), makeRecord({ id: "x:2" })];
    const current = expiryBuckets(clustered, "2026-01-01");
    const overridden = expiryBuckets(clustered, "2026-01-01", {
      intervals: new Map([
        ["x:1", 7],
        ["x:2", 14],
      ]),
    });
    expect(current.maxWeekCount).toBe(2);
    expect(overridden.maxWeekCount).toBe(1);
    expect(overridden.buckets[1]?.count).toBe(1);
    expect(overridden.buckets[2]?.count).toBe(1);
  });

  it("excludes records missing a current interval from both cohorts even when an override supplies one", () => {
    const records = [
      makeRecord({ id: "tech:has-interval" }),
      makeRecord({
        id: "tech:no-interval",
        verification: { last_verified_at: "2026-01-01", review_interval_days: null },
      }),
    ];
    const before = expiryBuckets(records, "2026-01-01");
    const after = expiryBuckets(records, "2026-01-01", {
      intervals: new Map([
        ["tech:has-interval", 7],
        ["tech:no-interval", 7],
      ]),
    });
    expect(before.skipped).toEqual({
      total: 1,
      missingDate: 0,
      invalidDate: 0,
      missingInterval: 1,
      invalidInterval: 0,
    });
    expect(after.skipped).toEqual(before.skipped);
    expect(before.bucketed).toBe(1);
    expect(after.bucketed).toBe(1);
  });

  it("rejects an invalid asOf", () => {
    expect(() => expiryBuckets([], "2026-02-30")).toThrow("invalid --as-of");
  });

  it("caps windowDays at 3650", () => {
    expect(MAX_WINDOW_DAYS).toBe(3650);
    expect(expiryBuckets([], "2026-01-01", { windowDays: MAX_WINDOW_DAYS }).windowDays).toBe(
      MAX_WINDOW_DAYS,
    );
    expect(() => expiryBuckets([], "2026-01-01", { windowDays: MAX_WINDOW_DAYS + 1 })).toThrow(
      "<= 3650",
    );
    expect(() => expiryBuckets([], "2026-01-01", { windowDays: 1_000_000 })).toThrow("<= 3650");
  });

  it("plain-object interval overrides do not read Object.prototype members", () => {
    const record = makeRecord({ id: "toString" });
    const result = expiryBuckets([record], "2026-01-01", { intervals: {} });
    expect(result.bucketed).toBe(1);
    expect(result.skipped.invalidInterval).toBe(0);
  });
});

describe("draft-freshness-stagger tiers and proposeInterval", () => {
  it("keeps every tier inside 30..365 for many ids", () => {
    const urgent = makeRecord({ id: "u:1" });
    const standard = makeRecord({ id: "s:1" });
    const stable = makeRecord({ id: "resource:stable", kind: "engineering_resource" });
    for (let i = 0; i < 200; i += 1) {
      const urgentValue = proposeInterval({ ...urgent, id: `u:${i}` }, 99);
      const standardValue = proposeInterval({ ...standard, id: `s:${i}` }, 0);
      const stableValue = proposeInterval({ ...stable, id: `resource:s${i}` }, 0);
      expect(urgentValue).toBeGreaterThanOrEqual(30);
      expect(urgentValue).toBeLessThanOrEqual(60);
      expect(standardValue).toBeGreaterThanOrEqual(90);
      expect(standardValue).toBeLessThanOrEqual(180);
      expect(stableValue).toBeGreaterThanOrEqual(270);
      expect(stableValue).toBeLessThanOrEqual(365);
    }
  });

  it("classifies popular and high-risk records as urgent", () => {
    expect(classifyTier(makeRecord(), POPULARITY_THRESHOLD).tier).toBe("urgent");
    expect(classifyTier(makeRecord(), 10).reasons).toContain(
      `popularity:10>=${POPULARITY_THRESHOLD}`,
    );
    expect(classifyTier(makeRecord(), POPULARITY_THRESHOLD - 1).tier).toBe("standard");
    expect(classifyTier(makeRecord({ security: { advisories: [{ id: "GHSA-1" }] } }), 0).tier).toBe(
      "urgent",
    );
    expect(
      classifyTier(
        makeRecord({ links: { security_advisories: "https://example.com/advisories" } }),
        0,
      ).reasons,
    ).toContain("links.security_advisories:present");
    expect(
      classifyTier(makeRecord({ links: { advisories: "https://example.com/advisories" } }), 0).tier,
    ).toBe("urgent");
    for (const status of ["stale", "deprecated", "unavailable", "disputed", "deleted"]) {
      const classified = classifyTier(
        makeRecord({ lifecycle: { status, checked_at: "2026-01-01" } }),
        0,
      );
      expect(classified.tier).toBe("urgent");
      expect(classified.reasons).toContain(`lifecycle:${status}`);
      const value = proposeInterval(
        makeRecord({ lifecycle: { status, checked_at: "2026-01-01" } }),
        0,
      );
      expect(value).toBeGreaterThanOrEqual(TIER_RANGES.urgent[0]);
      expect(value).toBeLessThanOrEqual(TIER_RANGES.urgent[1]);
    }
    expect(classifyTier(makeRecord({ security: { advisories: [] }, links: {} }), 0).tier).toBe(
      "standard",
    );
  });

  it("classifies stable docs/resources as stable, with urgent taking precedence", () => {
    expect(classifyTier(makeRecord({ kind: "engineering_resource" }), 0).tier).toBe("stable");
    expect(classifyTier(makeRecord({ kind: "language" }), 0).tier).toBe("stable");
    expect(classifyTier(makeRecord({ id: "resource:agents-md" }), 0).tier).toBe("stable");
    expect(classifyTier(makeRecord({ subcategory: "docs-authoring" }), 0).tier).toBe("stable");
    expect(classifyTier(makeRecord({ primary_category: "documentation" }), 0).tier).toBe("stable");
    expect(classifyTier(makeRecord({ subcategory: "docker-tools" }), 0).tier).toBe("standard");
    expect(classifyTier(makeRecord({ kind: "engineering_resource" }), 5).tier).toBe("urgent");
    expect(
      classifyTier(
        makeRecord({
          kind: "engineering_resource",
          security: { advisories: [{ id: "GHSA-9" }] },
        }),
        0,
      ).tier,
    ).toBe("urgent");
  });

  it("is deterministic and uses the injected hash function", () => {
    const record = makeRecord({ id: "tech:deterministic" });
    const first = proposeInterval(record, 0);
    for (let i = 0; i < 10; i += 1) {
      expect(proposeInterval(record, 0)).toBe(first);
      expect(stableHash("tech:deterministic")).toBe(stableHash("tech:deterministic"));
    }
    expect(stableHash("tech:a")).not.toBe(stableHash("tech:b"));
    const hashes = new Set(Array.from({ length: 100 }, (_, i) => stableHash(`tech:${i}`)));
    expect(hashes.size).toBeGreaterThan(90);

    expect(proposeInterval(record, 0, () => 0)).toBe(90);
    expect(proposeInterval(record, 0, () => 1)).toBe(91);
    expect(proposeInterval(record, 0, () => -1)).toBe(180);
    expect(proposeInterval(record, 0, () => 91)).toBe(90);
    expect(proposeInterval(makeRecord({ kind: "engineering_resource" }), 0, () => 0)).toBe(270);
    expect(proposeInterval(makeRecord(), 99, () => 0)).toBe(30);
    let calls = 0;
    proposeInterval(record, 0, (id) => {
      calls += 1;
      expect(id).toBe("tech:deterministic");
      return 5;
    });
    expect(calls).toBe(1);
  });
});

describe("draft-freshness-stagger popularity", () => {
  const collections = [
    { members: [{ id: "tech:a" }, { id: "tech:b" }, { id: "tech:a" }] },
    { members: ["tech:a", "tech:c"] },
  ];
  const evalRows = [
    { expected_ids: ["tech:a", "tech:d"] },
    { expected_ids: ["tech:b", "tech:b"] },
    { query_id: "q-1" },
    "nonsense",
  ];

  it("counts collection memberships and eval occurrences, deduped within each collection/row", () => {
    const breakdown = computePopularityBreakdown(collections, evalRows);
    // tech:a appears twice in collection 1 (deduped to 1 there) + once in
    // collection 2 + once in eval row 1.
    expect(breakdown.get("tech:a")).toEqual({ score: 3, collections: 2, evals: 1 });
    // tech:b listed twice in a single eval row counts once for that row.
    expect(breakdown.get("tech:b")).toEqual({ score: 2, collections: 1, evals: 1 });
    expect(breakdown.get("tech:c")).toEqual({ score: 1, collections: 1, evals: 0 });
    expect(breakdown.get("tech:d")).toEqual({ score: 1, collections: 0, evals: 1 });
    expect(computePopularity(collections, evalRows).get("tech:a")).toBe(3);
  });
});

describe("draft-freshness-stagger buildStaggerDraft", () => {
  it("reduces the cliff on a synthetic clustered fixture without mutating inputs", () => {
    const clustered: FreshnessRecordInput[] = Array.from({ length: 70 }, (_, i) =>
      makeRecord({
        id: `tech:cluster-${String(i).padStart(3, "0")}`,
        verification: { last_verified_at: "2026-01-01", review_interval_days: 90 },
      }),
    );
    const snapshot = JSON.stringify(clustered);
    const draft = buildStaggerDraft(clustered, new Map(), "2026-01-01");

    expect(JSON.stringify(clustered)).toBe(snapshot);
    expect(draft.records).toHaveLength(70);
    expect(draft.records.map((entry) => entry.id)).toEqual(
      [...clustered.map((record) => record.id)].sort(),
    );
    expect(draft.summary.before.max_week_count).toBe(70);
    expect(draft.summary.before.max_rolling_7day_count).toBe(70);
    expect(draft.summary.after.bucketed).toBe(70);
    expect(draft.summary.after.max_week_count).toBeLessThan(70);
    expect(draft.summary.after.max_week_count).toBeLessThanOrEqual(25);
    expect(draft.summary.after.max_rolling_7day_count).toBeLessThan(70);
    expect(draft.summary.cliff.max_week_reduction).toBeGreaterThan(0);
    expect(draft.summary.cliff.max_rolling_7day_reduction).toBeGreaterThan(0);
    for (const entry of draft.records) {
      expect(entry.current_review_interval_days).toBe(90);
      expect(entry.proposed_review_interval_days).toBeGreaterThanOrEqual(90);
      expect(entry.proposed_review_interval_days).toBeLessThanOrEqual(180);
      expect(entry.current_expiry).toBe("2026-04-01");
      expect(entry.proposed_expiry).not.toBeNull();
    }
    expect(draft.summary.before.buckets).toHaveLength(53);
    expect(draft.summary.after.buckets).toHaveLength(53);
  });

  it("records current vs proposed, tier reasons, and popularity per record sorted by id", () => {
    const records = [
      makeRecord({ id: "tech:z-standard" }),
      makeRecord({
        id: "resource:a-stable",
        kind: "engineering_resource",
        verification: { last_verified_at: "2026-01-01", review_interval_days: 180 },
      }),
      makeRecord({
        id: "tech:m-urgent",
        security: { advisories: [{ id: "GHSA-1" }] },
        verification: { last_verified_at: "2026-01-01", review_interval_days: 180 },
      }),
    ];
    const popularity = new Map([["tech:m-urgent", 0]]);
    const draft = buildStaggerDraft(records, popularity, "2026-01-01");
    expect(draft.records.map((entry) => entry.id)).toEqual([
      "resource:a-stable",
      "tech:m-urgent",
      "tech:z-standard",
    ]);
    const byId = new Map(draft.records.map((entry) => [entry.id, entry]));
    expect(byId.get("tech:z-standard")?.tier).toBe("standard");
    expect(byId.get("resource:a-stable")?.tier).toBe("stable");
    expect(byId.get("resource:a-stable")?.proposed_review_interval_days).toBeGreaterThanOrEqual(
      270,
    );
    expect(byId.get("tech:m-urgent")?.tier).toBe("urgent");
    expect(byId.get("tech:m-urgent")?.has_security_advisories).toBe(true);
    expect(byId.get("tech:m-urgent")?.proposed_review_interval_days).toBeLessThanOrEqual(60);
    expect(draft.summary.tier_counts).toEqual({ urgent: 1, standard: 1, stable: 1 });
    expect(draft.tier_ranges).toEqual({
      urgent: [30, 60],
      standard: [90, 180],
      stable: [270, 365],
    });
  });

  it("uses identical before/after cohorts: missing-interval records are skipped in both summaries", () => {
    const records = [
      makeRecord({ id: "tech:has-interval" }),
      makeRecord({
        id: "tech:no-interval",
        verification: { last_verified_at: "2026-01-01", review_interval_days: null },
      }),
    ];
    const draft = buildStaggerDraft(records, new Map(), "2026-01-01");
    expect(draft.summary.before.skipped.missingInterval).toBe(1);
    expect(draft.summary.after.skipped).toEqual(draft.summary.before.skipped);
    expect(draft.summary.before.bucketed).toBe(1);
    expect(draft.summary.after.bucketed).toBe(draft.summary.before.bucketed);
    // The excluded record still gets a proposal in the records list.
    const proposed = draft.records.find((entry) => entry.id === "tech:no-interval");
    expect(proposed?.current_review_interval_days).toBeNull();
    expect(proposed?.proposed_review_interval_days).toBeGreaterThanOrEqual(90);
    expect(proposed?.proposed_expiry).not.toBeNull();
  });

  it("plain-object popularity does not read Object.prototype members", () => {
    const record = makeRecord({ id: "toString" });
    const draft = buildStaggerDraft([record], {}, "2026-01-01");
    expect(draft.records[0]?.popularity_score).toBe(0);
    expect(draft.records[0]?.tier).toBe("standard");

    const own = buildStaggerDraft([record], { toString: 5 }, "2026-01-01");
    expect(own.records[0]?.popularity_score).toBe(5);
    expect(own.records[0]?.tier).toBe("urgent");
  });
});

describe("draft-freshness-stagger parseCliArgs", () => {
  it("defaults to today with the staging output path for that date", () => {
    const today = new Date().toISOString().slice(0, 10);
    const args = parseCliArgs([]);
    expect(args.asOf).toBe(today);
    expect(args.catalogPath).toBe("generated/catalog.json");
    expect(args.collectionsPath).toBe("generated/indexes/collections.json");
    expect(args.evalsDir).toBe("evals");
    expect(args.windowDays).toBe(365);
    expect(args.outPath).toBe(`staging/freshness-stagger/${today}.json`);
    expect(args.help).toBe(false);
  });

  it("accepts --as-of, positional dates, and --out overrides", () => {
    expect(parseCliArgs(["--as-of", "2026-12-13"]).asOf).toBe("2026-12-13");
    expect(parseCliArgs(["--as-of=2026-12-13"]).asOf).toBe("2026-12-13");
    expect(parseCliArgs(["2026-12-13"]).asOf).toBe("2026-12-13");
    expect(parseCliArgs(["--as-of=2026-12-13"]).outPath).toBe(
      "staging/freshness-stagger/2026-12-13.json",
    );
    expect(parseCliArgs(["--out", "staging/x.json"]).outPath).toBe("staging/x.json");
    expect(parseCliArgs(["--window-days=90"]).windowDays).toBe(90);
    expect(parseCliArgs(["--help"]).help).toBe(true);
  });

  it("rejects bad dates, bad window sizes, and unknown flags", () => {
    expect(() => parseCliArgs(["--as-of", "2026-02-30"])).toThrow("must be a valid YYYY-MM-DD");
    expect(() => parseCliArgs(["2026-13-01"])).toThrow("must be a valid YYYY-MM-DD");
    expect(() => parseCliArgs(["--window-days", "0"])).toThrow(
      "--window-days must be a positive integer",
    );
    expect(parseCliArgs(["--window-days", "3650"]).windowDays).toBe(3650);
    expect(() => parseCliArgs(["--window-days", "3651"])).toThrow("--window-days must be <= 3650");
    expect(() => parseCliArgs(["--window-days=999999"])).toThrow("<= 3650");
    expect(() => parseCliArgs(["--as-of"])).toThrow("--as-of requires a value");
    expect(() => parseCliArgs(["--nope"])).toThrow("unknown argument: --nope");
    expect(() => parseCliArgs(["2026-01-01", "2026-01-02"])).toThrow("unexpected argument");
  });
});
