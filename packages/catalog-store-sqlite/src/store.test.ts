import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";

const { DatabaseSync } = createRequire(`${process.cwd()}/`)("node:sqlite") as {
  DatabaseSync: new (p: string) => import("node:sqlite").DatabaseSync;
};

import { makeTestRecord } from "@toolchain/catalog-core";
import {
  FTS_POPULATE_SQL,
  insertsForBrandAssets,
  insertsForCollections,
  insertsForPlaybooks,
  insertsForRecord,
  insertsForRedirects,
  insertsForTaxonomy,
  SCHEMA_SQL,
} from "./sql";
import {
  allRecords,
  getBrandAsset,
  getCollection,
  getCompatibilityEdges,
  getPlaybook,
  getResource,
  getSections,
  getVersionSnapshot,
  listCollections,
  listPlaybooks,
  listTaxonomy,
  resolveRedirectId,
  searchCatalog,
  searchCatalogWithMeta,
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
  for (const s of insertsForPlaybooks([
    {
      schema_version: "1.0.0",
      slug: "rls-guide",
      title: "Multi-Tenant RLS Guide",
      domain: "data-architecture",
      summary: "Safe multi-tenant PostgreSQL RLS isolation guide.",
      symptoms: ["Cross-tenant leak"],
      pitfalls: [{ title: "BYPASSRLS", detail: "Do not connect as superuser." }],
      recommended_patterns: ["Use SET LOCAL"],
      related_resource_ids: ["tech:alpha"],
      verification_checklist: ["Test Tenant A vs Tenant B"],
      sources: [{ label: "Docs", url: "https://example.org/rls" }],
      last_reviewed_at: "2026-12-01",
      body: "# RLS",
      path: "knowledge/problems/rls-guide.md",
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
    expect(toFtsQuery("Node.js")).toBe('"node" OR "js"');
    expect(toFtsQuery("react-router")).toBe('"react" OR "router"');
    expect(toFtsQuery("C++")).toBe("");
    expect(toFtsQuery("")).toBe("");
    expect(searchFts({ db }, "")).toEqual([]);
    expect(searchFts({ db }, "alpha")).toContain("tech:alpha");
    expect(searchCatalog({ db }, { query: "alpha", limit: 5 })[0]?.record.id).toBe("tech:alpha");
    expect(searchCatalog({ db }, { query: "zzznomatch", limit: 5 })).toEqual([]);
    db.close();
  });

  it("returns accurate pagination metadata and empty no-match results", () => {
    const db = memDb();

    const page = searchCatalogWithMeta({ db }, { limit: 1 });
    expect(page.total).toBe(2);
    expect(page.returned).toBe(1);
    expect(page.has_more).toBe(true);

    const none = searchCatalogWithMeta({ db }, { query: "zzznomatch", limit: 5 });
    expect(none.items).toEqual([]);
    expect(none.total).toBe(0);
    expect(none.has_more).toBe(false);

    // Symbol queries the FTS tokenizer cannot represent must not fall back to
    // arbitrary catalog-order results.
    const symbol = searchCatalogWithMeta({ db }, { query: "C++", limit: 5 });
    expect(symbol.items).toEqual([]);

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
    expect(listPlaybooks({ db }).length).toBe(1);
    expect(getPlaybook({ db }, "rls-guide")?.title).toBe("Multi-Tenant RLS Guide");
    expect(getPlaybook({ db }, "missing")).toBeNull();

    for (const s of insertsForBrandAssets({
      schema_version: "1.1.0",
      source: "context.dev",
      verified_at: "2026-12-02",
      icons: {
        "tech:alpha": {
          url: "https://media.brand.dev/alpha.png",
          mode: "light",
          source_provider: "context.dev",
          context_dev_request_id: "req-1",
          verified_at: "2026-12-02",
        },
      },
    })) {
      db.exec(s);
    }
    expect(getBrandAsset({ db }, "legacy-alpha")?.url).toBe("https://media.brand.dev/alpha.png");
    expect(getBrandAsset({ db }, "missing")).toBeNull();
    db.close();
  });

  it("handles legacy v1 DBs without v2 tables gracefully", () => {
    const db = new DatabaseSync(":memory:");
    db.exec("CREATE TABLE resources (id TEXT PRIMARY KEY, json TEXT NOT NULL);");
    db.exec(
      "CREATE TABLE compatibility (resource_id TEXT, target_id TEXT, relation TEXT, status TEXT);",
    );
    const rec = makeTestRecord({
      id: "tech:legacy-a",
      name: "Legacy A",
      relationships: [
        {
          target_id: "tech:legacy-b",
          relation: "works_with",
          status: "verified",
          evidence_ids: ["e1"],
        },
      ],
    });
    db.prepare("INSERT INTO resources (id, json) VALUES (?, ?)").run(rec.id, JSON.stringify(rec));
    expect(resolveRedirectId({ db }, "a")).toEqual({ canonicalId: "a", redirectedFrom: null });
    expect(getVersionSnapshot({ db }, "a", "1")).toBeNull();
    expect(getBrandAsset({ db }, "a")).toBeNull();
    expect(getCompatibilityEdges({ db }, "tech:legacy-a").length).toBe(1);
    expect(getCompatibilityEdges({ db }, "tech:legacy-b").length).toBe(1);
    expect(listTaxonomy({ db })).toEqual([]);
    expect(listCollections({ db })).toEqual([]);
    expect(getCollection({ db }, "any")).toBeNull();
    expect(listPlaybooks({ db })).toEqual([]);
    expect(getPlaybook({ db }, "any")).toBeNull();
    db.close();
  });
});
