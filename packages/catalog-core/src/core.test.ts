import { describe, expect, it } from "vitest";
import { compareResources } from "./compare";
import { filterResources } from "./filter";
import { makeTestRecord } from "./make-test-record";
import { rankResources } from "./rank";
import { searchResources } from "./search";

const records = [
  makeTestRecord({
    id: "devtool-supabase",
    name: "Supabase",
    kind: "developer_tool",
    summary: "Open source Firebase alternative with PostgreSQL.",
    categories: ["baas", "open-source", "self-hostable"],
    profile: { languages: ["TypeScript", "Python"], platforms: ["linux"] },
    license: { spdx: "MIT", status: "verified", evidence_ids: [] },
  }),
  makeTestRecord({
    id: "tool-vitest",
    name: "Vitest",
    kind: "library",
    summary: "Fast unit test framework powered by Vite.",
    categories: ["test-runner", "open-source"],
    profile: { languages: ["TypeScript"], platforms: ["linux"] },
    license: { spdx: "MIT", status: "verified", evidence_ids: [] },
  }),
  makeTestRecord({
    id: "lib-postgresql",
    name: "PostgreSQL",
    kind: "library",
    summary: "Advanced open source relational database.",
    categories: ["relational-database", "open-source", "self-hostable"],
    profile: { languages: ["SQL"], platforms: ["linux"] },
    license: { spdx: "PostgreSQL", status: "verified", evidence_ids: [] },
  }),
];

describe("filterResources", () => {
  it("filters by kind (hard filter)", () => {
    const r = filterResources(records, { kind: ["developer_tool"] });
    expect(r.map((x) => x.id)).toEqual(["devtool-supabase"]);
  });

  it("filters by category with OR logic", () => {
    const r = filterResources(records, { categories: ["test-runner", "baas"] });
    expect(r.map((x) => x.id).sort()).toEqual(["devtool-supabase", "tool-vitest"]);
  });

  it("filters by language case-insensitively", () => {
    const r = filterResources(records, { language: "typescript" });
    expect(r.map((x) => x.id).sort()).toEqual(["devtool-supabase", "tool-vitest"]);
  });

  it("filters self-hostable", () => {
    const r = filterResources(records, { selfHostable: true });
    expect(r.map((x) => x.id).sort()).toEqual(["devtool-supabase", "lib-postgresql"]);
  });
});

describe("rankResources", () => {
  it("ranks name match above body match", () => {
    const r = rankResources(records, "vitest");
    expect(r[0]?.record.id).toBe("tool-vitest");
  });

  it("produces explainable fit, not an unexplained score", () => {
    const r = rankResources(records, "vitest");
    expect(r[0]?.fit.matched.length).toBeGreaterThan(0);
  });

  it("is deterministic with stable tie-break", () => {
    const a = rankResources(records, "").map((x) => x.record.id);
    const b = rankResources(records, "").map((x) => x.record.id);
    expect(a).toEqual(b);
  });
});

describe("searchResources", () => {
  it("applies hard filters before ranking and respects limit", () => {
    const r = searchResources(records, { query: "database", kind: ["library"], limit: 1 });
    expect(r.length).toBe(1);
    expect(r[0]?.record.id).toBe("lib-postgresql");
  });

  it("defaults to 5 results", () => {
    const many = Array.from({ length: 10 }, (_, i) => makeTestRecord({ id: `x-${i}` }));
    expect(searchResources(many, {}).length).toBe(5);
  });

  it("returns zero results when a query matches no records", () => {
    expect(searchResources(records, { query: "nonexistent-query-token" })).toEqual([]);
  });

  it("returns zero results for punctuation-only queries", () => {
    expect(searchResources(records, { query: "!!!" })).toEqual([]);
  });

  it("matches symbol technology tokens instead of arbitrary records", () => {
    const symbolRecords = [
      makeTestRecord({
        id: "lib-cpp-bindings",
        name: "Native Bindings",
        summary: "C++ interop layer for Node.js",
        _body: "Works with C++ and Rust.",
      }),
    ];
    const hit = searchResources(symbolRecords, { query: "C++" });
    expect(hit.map((x) => x.record.id)).toEqual(["lib-cpp-bindings"]);
    expect(hit[0]?.fit.matchedFields).toContain("summary");
  });

  it("does not treat a one-letter query as a universal substring", () => {
    expect(searchResources(records, { query: "C" })).toEqual([]);
  });
});

describe("compareResources", () => {
  it("compares up to 5 known ids and never crowns a winner", () => {
    const r = compareResources(records, ["devtool-supabase", "tool-vitest", "missing"]);
    expect(r.ids).toEqual(["devtool-supabase", "tool-vitest"]);
    expect(r.records.length).toBe(2);
    expect(r.dimensions.length).toBeGreaterThan(0);
  });

  it("caps at 5 candidates", () => {
    const ids = records.map((r) => r.id).concat(["a", "b", "c", "d", "e", "f"]);
    expect(compareResources(records, ids).ids.length).toBeLessThanOrEqual(5);
  });
});
