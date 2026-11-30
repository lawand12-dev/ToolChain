import { describe, expect, it } from "vitest";
import { checkFreshness, daysBetween } from "./freshness";
import type { CatalogRecord } from "./types";

const base = (over: Partial<CatalogRecord>): CatalogRecord => ({
  schema_version: "1.0.0",
  id: "devtool-x",
  kind: "developer_tool",
  name: "X",
  summary: "A sufficiently long summary for testing here.",
  categories: ["c"],
  links: {},
  evidence: [
    {
      id: "ev-x-001",
      claim: "x",
      source_url: "https://x.com",
      source_type: "official_documentation",
      scope: {},
      observed_at: "2026-01-01",
      verification: "verified_from_official_source",
      confidence: "high",
    },
  ],
  lifecycle: { status: "active", checked_at: "2026-01-01" },
  profile: {},
  ...over,
});

describe("daysBetween", () => {
  it("computes integer day difference", () => {
    expect(daysBetween("2026-01-01", "2026-01-11")).toBe(10);
    expect(daysBetween("2026-01-01", "2025-12-31")).toBe(-1);
  });
  it("null for unparseable", () => {
    expect(daysBetween("nope", "2026-01-01")).toBeNull();
  });
});

describe("checkFreshness", () => {
  it("flags stale evidence + stale lifecycle", () => {
    const r = base({});
    const issues = checkFreshness([r], "2027-01-01", 180, 300);
    expect(issues.some((i) => i.kind === "stale_evidence")).toBe(true);
    expect(issues.some((i) => i.kind === "stale_lifecycle")).toBe(true);
  });

  it("clean when fresh", () => {
    const r = base({ lifecycle: { status: "active", checked_at: "2026-11-30" }, evidence: [] });
    // no evidence => nothing stale; but schema would require evidence; this tests logic
    const issues = checkFreshness([r], "2026-11-30", 180, 365);
    expect(issues.length).toBe(0);
  });

  it("flags deprecated/unavailable", () => {
    const r = base({ lifecycle: { status: "deprecated", checked_at: "2026-11-30" } });
    expect(checkFreshness([r], "2026-11-30").some((i) => i.kind === "deprecated")).toBe(true);
  });
});
