import { createRequire } from "node:module";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const { DatabaseSync } = createRequire(`${process.cwd()}/`)("node:sqlite") as {
  DatabaseSync: new (path: string) => import("node:sqlite").DatabaseSync;
};

import { makeTestRecord } from "@toolchain/catalog-core";
import type { CatalogDb } from "@toolchain/catalog-store-sqlite";
import { FTS_POPULATE_SQL, insertsForRecord, SCHEMA_SQL } from "@toolchain/catalog-store-sqlite";
import { compareResourcesTool, getResource, searchResources } from "./tools";

let c: CatalogDb;
beforeAll(() => {
  const db = new DatabaseSync(":memory:");
  db.exec(`PRAGMA foreign_keys = ON;${SCHEMA_SQL}`);
  const a = makeTestRecord({
    id: "a",
    name: "Alpha",
    kind: "developer_tool",
    summary: "alpha testing tool",
  });
  const b = makeTestRecord({ id: "b", name: "Beta", kind: "library", summary: "beta library" });
  db.exec("BEGIN");
  for (const r of [a, b]) for (const s of insertsForRecord(r)) db.exec(s);
  db.exec("COMMIT");
  db.exec(FTS_POPULATE_SQL);
  c = { db };
});
afterAll(() => c.db.close());

describe("mcp tools", () => {
  it("search_resources returns items + meta + match_reasons", () => {
    const out = searchResources(c, { query: "alpha", limit: 5 });
    expect(out.meta.returned).toBe(out.items.length);
    expect(out.items[0]?.id).toBe("a");
    expect(Array.isArray(out.items[0]?.match_reasons)).toBe(true);
    expect(out.items[0]?.evidence_ids.length).toBeGreaterThan(0);
  });

  it("search_resources clamps limit to 20", () => {
    const out = searchResources(c, { limit: 999 });
    expect(out.items.length).toBeLessThanOrEqual(20);
  });

  it("get_resource returns full profile", () => {
    const out = getResource(c, "a");
    expect(out.found).toBe(true);
  });

  it("get_resource not found", () => {
    expect(getResource(c, "nope").found).toBe(false);
  });

  it("compare_resources returns ids + missing", () => {
    const out = compareResourcesTool(c, ["a", "b", "missing"]);
    expect(out.ids).toEqual(["a", "b"]);
    expect(out.missing_ids).toEqual(["missing"]);
  });
});
