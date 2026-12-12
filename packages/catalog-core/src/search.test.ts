import { describe, expect, it } from "vitest";
import { makeTestRecord } from "./make-test-record";
import { rankResources } from "./rank";
import { candidateRecords, searchResources, searchResourcesWithMeta } from "./search";
import type { CatalogRecord } from "./types";

function fixture(): CatalogRecord[] {
  return [
    makeTestRecord({
      id: "tech:exact-name",
      name: "React Router",
      summary: "Client routing library",
      categories: ["web-frameworks"],
    }),
    makeTestRecord({
      id: "tech:exact-alias",
      name: "Nebula Interface",
      aliases: ["NebulaJS"],
      summary: "Interface toolkit",
      categories: ["ui"],
    }),
    makeTestRecord({
      id: "tech:strong-tag",
      name: "Data Kit",
      tags: ["embeddings", "zephyr"],
      summary: "Helper kit",
      categories: ["data"],
    }),
    makeTestRecord({
      id: "tech:strong-category",
      name: "Storage Engine",
      categories: ["vector-database"],
      summary: "Engine",
    }),
    makeTestRecord({
      id: "tech:weak-body",
      name: "Quiet Tool",
      summary: "A quiet helper",
      _body: "zephyr internals explained with quasar traces",
    }),
    makeTestRecord({
      id: "tech:weak-summary",
      name: "Plain Tool",
      summary: "zephyr friendly helper with quasar notes",
    }),
    makeTestRecord({
      id: "tech:unrelated",
      name: "Unrelated",
      summary: "nothing relevant here",
    }),
  ];
}

describe("match labels", () => {
  it("labels name and alias hits exact", () => {
    const byName = searchResourcesWithMeta(fixture(), { query: "react router", limit: 5 });
    expect(byName.items.map((i) => i.record.id)).toEqual(["tech:exact-name"]);
    expect(byName.items[0]?.match).toBe("exact");

    const byAlias = searchResourcesWithMeta(fixture(), { query: "nebulajs", limit: 5 });
    expect(byAlias.items.map((i) => i.record.id)).toEqual(["tech:exact-alias"]);
    expect(byAlias.items[0]?.match).toBe("exact");
  });

  it("labels tag and category hits strong", () => {
    const byTag = searchResourcesWithMeta(fixture(), { query: "embeddings", limit: 5 });
    expect(byTag.items.map((i) => i.record.id)).toEqual(["tech:strong-tag"]);
    expect(byTag.items[0]?.match).toBe("strong");

    const byCategory = searchResourcesWithMeta(fixture(), { query: "vector database", limit: 5 });
    expect(byCategory.items.map((i) => i.record.id)).toEqual(["tech:strong-category"]);
    expect(byCategory.items[0]?.match).toBe("strong");
  });

  it("labels body-only and summary-only hits weak and sets weak_only", () => {
    const result = searchResourcesWithMeta(fixture(), { query: "quasar", limit: 5 });
    expect(result.items.map((i) => i.record.id).sort()).toEqual([
      "tech:weak-body",
      "tech:weak-summary",
    ]);
    expect(result.items.every((i) => i.match === "weak")).toBe(true);
    expect(result.match_summary).toEqual({ exact: 0, strong: 0, weak: 2 });
    expect(result.weak_only).toBe(true);
  });

  it("reports mixed buckets and clears weak_only when a strong hit exists", () => {
    const result = searchResourcesWithMeta(fixture(), { query: "zephyr", limit: 5 });
    expect(result.items.map((i) => i.record.id).sort()).toEqual([
      "tech:strong-tag",
      "tech:weak-body",
      "tech:weak-summary",
    ]);
    expect(result.match_summary).toEqual({ exact: 0, strong: 1, weak: 2 });
    expect(result.weak_only).toBe(false);
  });

  it("omits match for no-query listings and reports an empty summary", () => {
    const records = fixture();
    const result = searchResourcesWithMeta(records, { limit: 50 });
    expect(result.items).toHaveLength(records.length);
    for (const item of result.items) expect("match" in item).toBe(false);
    expect(result.match_summary).toEqual({ exact: 0, strong: 0, weak: 0 });
    expect(result.weak_only).toBe(false);
    expect(result.total).toBe(records.length);
  });

  it("counts the pre-limit matched set even when the page is truncated", () => {
    const records = Array.from({ length: 3 }, (_, i) =>
      makeTestRecord({
        id: `tech:weak-${i}`,
        name: `Weak ${i}`,
        summary: "helper",
        _body: "zephyr internals",
      }),
    );
    const result = searchResourcesWithMeta(records, { query: "zephyr", limit: 1 });
    expect(result.total).toBe(3);
    expect(result.returned).toBe(1);
    expect(result.match_summary).toEqual({ exact: 0, strong: 0, weak: 3 });
    expect(result.weak_only).toBe(true);
  });

  it("keeps total, order, and relevance identical to the unlabelled ranking", () => {
    const records = fixture();
    // Pre-A6 pipeline: candidate gate, then rank. Labels must not alter it.
    const baseline = rankResources(candidateRecords(records, "zephyr"), "zephyr").filter(
      (item) => item.fit.matchedFields.length > 0,
    );
    const result = searchResourcesWithMeta(records, { query: "zephyr", limit: 5 });
    expect(result.total).toBe(baseline.length);
    expect(result.items.map((i) => i.record.id)).toEqual(baseline.map((i) => i.record.id));
    expect(result.items.map((i) => i.relevance)).toEqual(baseline.map((i) => i.relevance));
  });

  it("exposes match through searchResources items", () => {
    const [first] = searchResources(fixture(), { query: "react router" });
    expect(first?.match).toBe("exact");
  });
});
