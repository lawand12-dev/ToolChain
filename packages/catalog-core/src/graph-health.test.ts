import { readFileSync } from "node:fs";
import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { describe, expect, it } from "vitest";
import { conflictsFor, graphHealth } from "./graph-health";
import { makeTestRecord } from "./make-test-record";

function record(id: string, relationships: CatalogRecord["relationships"]): CatalogRecord {
  return makeTestRecord({ id, relationships });
}

describe("graph health", () => {
  it("finds dangling, one-way, unevidenced, duplicate, and conflicting edges", () => {
    const records = [
      record("tech:a", [
        { target_id: "tech:b", relation: "works_with", status: "verified", evidence_ids: ["ev-1"] },
        { target_id: "tech:b", relation: "works_with", status: "verified", evidence_ids: ["ev-1"] },
        {
          target_id: "tech:missing",
          relation: "integrates_with",
          status: "verified",
          evidence_ids: ["ev-1"],
        },
        {
          target_id: "tech:c",
          relation: "incompatible_with",
          status: "verified",
          evidence_ids: [],
        },
      ]),
      record("tech:b", []),
      record("tech:c", [
        { target_id: "tech:a", relation: "works_with", status: "verified", evidence_ids: ["ev-2"] },
      ]),
    ];

    const health = graphHealth(records);
    expect(health.edges).toBe(5);
    expect(health.dangling.map((item) => item.target_id)).toEqual(["tech:missing"]);
    expect(health.one_way.map((item) => `${item.source_id}->${item.target_id}`)).toContain(
      "tech:a->tech:b",
    );
    expect(health.without_evidence.map((item) => item.relation)).toEqual(["incompatible_with"]);
    expect(health.duplicates).toHaveLength(1);
    expect(health.conflicts).toEqual([
      { a: "tech:a", b: "tech:c", relations: ["incompatible_with", "works_with"] },
    ]);
    expect(conflictsFor(records, "tech:c")).toHaveLength(1);
    expect(conflictsFor(records, "tech:b")).toHaveLength(0);
  });

  it("is clean on the shipped catalog", () => {
    const records = JSON.parse(readFileSync("generated/catalog.json", "utf8")) as CatalogRecord[];
    const health = graphHealth(records);
    expect(health.dangling).toEqual([]);
    expect(health.duplicates).toEqual([]);
    expect(health.conflicts).toEqual([]);
  });
});
