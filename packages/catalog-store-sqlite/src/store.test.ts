import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";

const { DatabaseSync } = createRequire(`${process.cwd()}/`)("node:sqlite") as {
  DatabaseSync: new (p: string) => import("node:sqlite").DatabaseSync;
};

import { makeTestRecord } from "@toolchain/catalog-core";
import {
  FTS_POPULATE_SQL,
  insertsForCollections,
  insertsForRecord,
  insertsForRedirects,
  insertsForTaxonomy,
  SCHEMA_SQL,
} from "./sql";
import {
  allRecords,
  getCollection,
  getCompatibilityEdges,
  getResource,
  getSections,
  getVersionSnapshot,
  listCollections,
  listTaxonomy,
  resolveRedirectId,
  searchCatalog,
  searchFts,
  toFtsQuery,
} from "./store";

function memDb() {
  const db = new DatabaseSync(":memory:");
  db.exec(`PRAGMA foreign_keys = ON;${SCHEMA_SQL}`);
  const a = makeTestRecord({
    id: "tech:alpha",
    name: "Alpha",
    summary: "testing tool",
    profile: {
      compatibility: [
        {
          target_id: "tech:beta",
          relation: "works_with",
          status: "verified",
          version_constraint: ">=2",
          conditions: "Tested",
          evidence_ids: ["ev-1"],
        },
      ],
    },
    _sections: [{ name: "main", file: "a.md", body: "x" }],
    _version_snapshots: [
      {
        resource_id: "tech:alpha",
        applies_to_major: "1",
        status: "maintenance",
        migration_url: "https://example.org/upgrade",
        last_verified_at: "2026-12-01",
        body: "Delta v1",
        path: "knowledge/versions/tech-alpha/1.md",
      },
    ],
  });
  const b = makeTestRecord({ id: "tech:beta", name: "Beta", summary: "companion library" });
  db.exec("BEGIN");
  for (const r of [a, b]) for (const s of insertsForRecord(r)) db.exec(s);
  for (const s of insertsForRedirects([
    {
      type: "id_alias",
      from_id: "legacy-alpha",
      to_id: "tech:alpha",
      to_path: "knowledge/resources/quality-security/testing-frameworks/alpha.md",
      moved_at: "2026-12-01",
      reason: "Renamed",
    },
  ])) {
    db.exec(s);
  }
  for (const s of insertsForTaxonomy([
    {
      slug: "quality-security",
      label: "Quality & Security",
      description: "Testing tools",
      include: "Testing",
      exclude: "Hosting",
      subcategories: [
        {
          slug: "testing-frameworks",
          label: "Testing Frameworks",
          description: "Runners",
          examples: ["vitest"],
        },
      ],
    },
  ])) {
    db.exec(s);
  }
  for (const s of insertsForCollections([
    {
      schema_version: "1.0.0",
      slug: "test-kit",
      title: "Test Kit",
      collection_type: "use_case",
      summary: "Curated test tools",
      maintained_by: "@maintainers",
      last_reviewed_at: "2026-12-01",
      members: [
        { id: "tech:alpha", role: "Runner" },
        { id: "tech:beta", role: "Library" },
      ],
    },
  ])) {
    db.exec(s);
  }
  db.exec("COMMIT");
  db.exec(FTS_POPULATE_SQL);
  return db;
}

describe("store", () => {
  it("allRecords + getResource (direct and redirected) + getSections", () => {
    const db = memDb();
    expect(allRecords({ db }).length).toBe(2);
    expect(getResource({ db }, "tech:alpha")?.name).toBe("Alpha");
    expect(getResource({ db }, "legacy-alpha")?.id).toBe("tech:alpha");
    expect(resolveRedirectId({ db }, "legacy-alpha")).toEqual({
      canonicalId: "tech:alpha",
      redirectedFrom: "legacy-alpha",
    });
    expect(getResource({ db }, "x")).toBeNull();
    expect(getSections({ db }, "legacy-alpha").length).toBeGreaterThan(0);
    db.close();
  });

  it("FTS5 search + toFtsQuery", () => {
    const db = memDb();
    expect(toFtsQuery("alpha testing!")).toBe('"alpha" OR "testing"');
    expect(toFtsQuery("")).toBe("");
    expect(searchFts({ db }, "")).toEqual([]);
    expect(searchFts({ db }, "alpha")).toContain("tech:alpha");
    expect(searchCatalog({ db }, { query: "alpha", limit: 5 })[0]?.record.id).toBe("tech:alpha");
    expect(searchCatalog({ db }, { query: "zzznomatch", limit: 5 }).length).toBe(2);
    db.close();
  });

  it("queries version snapshots, compatibility edges, taxonomy, and collections", () => {
    const db = memDb();
    expect(getVersionSnapshot({ db }, "legacy-alpha", "1")?.body).toBe("Delta v1");
    expect(getVersionSnapshot({ db }, "tech:alpha", "99")).toBeNull();

    expect(
      getCompatibilityEdges({ db }, "tech:alpha", {
        targetId: "tech:beta",
        relation: ["works_with"],
      }).length,
    ).toBe(1);
    expect(getCompatibilityEdges({ db }, "tech:beta", { targetId: "legacy-alpha" }).length).toBe(1);
    expect(
      getCompatibilityEdges({ db }, "tech:alpha", { relation: ["incompatible_with"] }),
    ).toEqual([]);

    expect(listTaxonomy({ db }).length).toBe(1);
    expect(listCollections({ db }).length).toBe(1);
    expect(getCollection({ db }, "test-kit")?.title).toBe("Test Kit");
    expect(getCollection({ db }, "missing")).toBeNull();
    db.close();
  });

  it("handles legacy v1 DBs without v2 tables gracefully", () => {
    const db = new DatabaseSync(":memory:");
    db.exec("CREATE TABLE resources (id TEXT PRIMARY KEY, json TEXT NOT NULL);");
    expect(resolveRedirectId({ db }, "a")).toEqual({ canonicalId: "a", redirectedFrom: null });
    expect(getVersionSnapshot({ db }, "a", "1")).toBeNull();
    expect(listTaxonomy({ db })).toEqual([]);
    expect(listCollections({ db })).toEqual([]);
    expect(getCollection({ db }, "any")).toBeNull();
    db.close();
  });
});
