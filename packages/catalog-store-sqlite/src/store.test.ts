import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";

const { DatabaseSync } = createRequire(`${process.cwd()}/`)("node:sqlite") as {
  DatabaseSync: new (p: string) => import("node:sqlite").DatabaseSync;
};

import { makeTestRecord, searchResourcesWithMeta } from "@toolchain-run/catalog-core";
import {
  FTS_POPULATE_SQL,
  insertRecord,
  insertResourceFts,
  insertsForBrandAssets,
  insertsForCollections,
  insertsForPlaybooks,
  insertsForRecord,
  insertsForRedirects,
  insertsForTaxonomy,
  prepareInsertStatements,
  SCHEMA_SQL,
} from "./sql";
import type { CatalogDb } from "./store";
import {
  allRecords,
  getBrandAsset,
  getCollection,
  getCompatibilityEdges,
  getPlaybook,
  getResource,
  getSections,
  getVersionSnapshot,
  hybridSearchCatalog,
  listCollections,
  listPlaybooks,
  listTaxonomy,
  resolveRedirectId,
  searchCatalog,
  searchCatalogWithMeta,
  searchFts,
  searchSemanticVectors,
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

/** Records (id-sorted, matching `allRecords` order) for SQLite/JSON parity checks. */
function parityFixture() {
  const db = new DatabaseSync(":memory:");
  db.exec(`PRAGMA foreign_keys = ON;${SCHEMA_SQL}`);
  const records = [
    makeTestRecord({
      id: "tech:alpha-testing",
      name: "Alpha Testing Toolkit",
      summary: "Fast alpha testing framework for unit suites",
      categories: ["testing-quality"],
      primary_category: "testing-quality",
      _body: "Alpha harness runs browser tests quickly.",
    }),
    makeTestRecord({
      id: "tech:angular-core",
      name: "@angular/core",
      summary: "Framework toolkit for web apps",
      categories: ["web-frameworks"],
      primary_category: "web-frameworks",
    }),
    makeTestRecord({
      id: "tech:beta-runner",
      name: "Beta Runner",
      summary: "Companion testing library paired with alpha suites",
      categories: ["testing-quality"],
      primary_category: "testing-quality",
      _body: "Beta docs explain suite execution.",
    }),
    makeTestRecord({
      id: "tech:cpp-systems",
      name: "Systems C++ Toolkit",
      summary: "Systems programming toolkit",
      categories: ["languages"],
      primary_category: "languages",
    }),
    makeTestRecord({
      id: "tech:delta-search",
      name: "Delta Search",
      summary: "Full text search indexing",
      categories: ["search"],
      primary_category: "search",
    }),
    makeTestRecord({
      id: "tech:gamma-vector",
      name: "Gamma Vector Database",
      summary: "Vector database storage engine",
      categories: ["data-storage"],
      primary_category: "data-storage",
    }),
  ];
  db.exec("BEGIN");
  for (const r of records) for (const s of insertsForRecord(r)) db.exec(s);
  db.exec("COMMIT");
  db.exec(FTS_POPULATE_SQL);
  return { db, records };
}

type ParityResult = ReturnType<typeof searchResourcesWithMeta>;

function parityShape(result: ParityResult) {
  return {
    total: result.total,
    returned: result.returned,
    has_more: result.has_more,
    query: result.query,
    match_summary: result.match_summary,
    weak_only: result.weak_only,
    items: result.items.map((i) => ({
      id: i.record.id,
      relevance: i.relevance,
      fit: i.fit,
      match: i.match ?? null,
    })),
    diagnostics: result.diagnostics ?? null,
  };
}

describe("searchCatalogWithMeta FTS parity with catalog-core", () => {
  const cases: Array<{
    name: string;
    filters: Parameters<typeof searchResourcesWithMeta>[1];
    /** True when the FTS subset path must run (no full-catalog JSON load). */
    ftsPath: boolean;
  }> = [
    { name: "single token", filters: { query: "alpha", limit: 5 }, ftsPath: true },
    { name: "multi token", filters: { query: "alpha testing", limit: 5 }, ftsPath: true },
    {
      name: "query + hard category filter",
      filters: { query: "testing", category: "testing-quality", limit: 5 },
      ftsPath: true,
    },
    {
      name: "scoped name falls back",
      filters: { query: "@angular/core", limit: 5 },
      ftsPath: false,
    },
    { name: "symbol query falls back", filters: { query: "C++", limit: 5 }, ftsPath: false },
    {
      name: "zero-hit nonsense falls back",
      filters: { query: "zzqxnomatch", limit: 5 },
      ftsPath: false,
    },
    {
      name: "filter-only query falls back",
      filters: { category: "data-storage", limit: 5 },
      ftsPath: false,
    },
    {
      name: "query + excluding filter (zero-hit diagnostics)",
      filters: { query: "alpha", category: "data-storage", limit: 5 },
      ftsPath: false,
    },
  ];

  for (const { name, filters, ftsPath } of cases) {
    it(name, () => {
      const { db, records } = parityFixture();
      const handle: CatalogDb = { db };
      const sqlite = searchCatalogWithMeta(handle, filters);
      const core = searchResourcesWithMeta(records, filters);
      expect(parityShape(sqlite as ParityResult)).toEqual(parityShape(core));
      if (ftsPath) {
        // FTS subset path: the full catalog JSON was never parsed.
        expect(handle.cache?.records).toBeUndefined();
        expect(handle.cache?.searchRecords).toBeUndefined();
      } else {
        expect(handle.cache?.searchRecords ?? handle.cache?.records).toHaveLength(records.length);
      }
      db.close();
    });
  }

  it("broad query over >200 matches keeps full total and top-5 order (cap 1000)", () => {
    const db = new DatabaseSync(":memory:");
    db.exec(`PRAGMA foreign_keys = ON;${SCHEMA_SQL}`);
    const matching = Array.from({ length: 260 }, (_, i) =>
      makeTestRecord({
        id: `tech:db-${String(i).padStart(3, "0")}`,
        name: `Database Tool ${i}`,
        summary: `database engine number ${i} for storage`,
        _body: i % 3 === 0 ? "database internals deep dive" : "",
      }),
    );
    const filler = Array.from({ length: 5 }, (_, i) =>
      makeTestRecord({
        id: `tech:other-${i}`,
        name: `Unrelated ${i}`,
        summary: "unrelated tooling",
      }),
    );
    const records = [...matching, ...filler];
    db.exec("BEGIN");
    for (const r of records) for (const s of insertsForRecord(r)) db.exec(s);
    db.exec("COMMIT");
    db.exec(FTS_POPULATE_SQL);

    const handle: CatalogDb = { db };
    const filters = { query: "database", limit: 5 };
    const sqlite = searchCatalogWithMeta(handle, filters);
    const core = searchResourcesWithMeta(records, filters);
    expect(sqlite.total).toBe(260);
    expect(sqlite.total).toBe(core.total);
    expect(sqlite.items.map((i) => i.record.id)).toEqual(core.items.map((i) => i.record.id));
    expect(parityShape(sqlite as ParityResult)).toEqual(parityShape(core));
    expect(handle.cache?.records).toBeUndefined();
    db.close();
  });

  it("postgres-like parity: non-FTS-field whole-token matches kept, substring-only excluded", () => {
    const db = new DatabaseSync(":memory:");
    db.exec(`PRAGMA foreign_keys = ON;${SCHEMA_SQL}`);
    const base = { summary: "friendly helper tool", categories: ["tooling"] };
    const records = [
      makeTestRecord({
        ...base,
        id: "tech:alias-only",
        name: "Alias Only Tool",
        aliases: ["postgres"],
      }),
      makeTestRecord({
        ...base,
        id: "tech:body-substring",
        name: "Body Substring Tool",
        summary: "postgresql friendly helper",
        _body: "postgresql internals explained",
      }),
      makeTestRecord({
        ...base,
        id: "tech:body-whole",
        name: "Body Whole Tool",
        _body: "postgres internals explained",
      }),
      makeTestRecord({
        ...base,
        id: "tech:external-only",
        name: "External Only Tool",
        external_ids: { npm_package: "postgres" },
      }),
      makeTestRecord({
        ...base,
        id: "tech:filler",
        name: "Filler Tool",
        summary: "unrelated helper",
      }),
      makeTestRecord({
        ...base,
        id: "tech:fit-only",
        name: "Fit Only Tool",
        fit: {
          use_when: [{ statement: "store data in postgres today", evidence_ids: ["ev-1"] }],
          avoid_when: [{ statement: "you need mysql instead", evidence_ids: ["ev-1"] }],
        },
      }),
      makeTestRecord({
        ...base,
        id: "tech:name-substring",
        name: "PostgreSQL Tool",
        aliases: ["PostgreSQL"],
      }),
      makeTestRecord({
        ...base,
        id: "tech:subcat-only",
        name: "Subcat Only Tool",
        subcategory: "postgres",
      }),
      makeTestRecord({ ...base, id: "tech:tag-only", name: "Tag Only Tool", tags: ["postgres"] }),
    ];
    db.exec("BEGIN");
    for (const r of records) for (const s of insertsForRecord(r)) db.exec(s);
    db.exec("COMMIT");
    db.exec(FTS_POPULATE_SQL);

    const handle: CatalogDb = { db };
    const filters = { query: "postgres", limit: 10 };
    const sqlite = searchCatalogWithMeta(handle, filters);
    const core = searchResourcesWithMeta(records, filters);
    expect(parityShape(sqlite as ParityResult)).toEqual(parityShape(core));
    // alias/tag/subcategory/fit/body whole-token records rank-match;
    // external_ids records are core candidates but rank-miss (no rank field),
    // and substring-only records are excluded by the candidate gate.
    expect(sqlite.total).toBe(5);
    expect(sqlite.items.map((i) => i.record.id).sort()).toEqual([
      "tech:alias-only",
      "tech:body-whole",
      "tech:fit-only",
      "tech:subcat-only",
      "tech:tag-only",
    ]);
    expect(Object.fromEntries(sqlite.items.map((i) => [i.record.id, i.match]))).toEqual({
      "tech:alias-only": "exact",
      "tech:body-whole": "weak",
      "tech:fit-only": "strong",
      "tech:subcat-only": "strong",
      "tech:tag-only": "strong",
    });
    expect(sqlite.match_summary).toEqual({ exact: 1, strong: 3, weak: 1 });
    expect(sqlite.weak_only).toBe(false);
    // Subset path taken (FTS + JSON-substring superset), not a full scan.
    expect(handle.cache?.records).toBeUndefined();
    db.close();
  });

  it("SQLite labels body-only weak hits and weak_only exactly like catalog-core", () => {
    const db = new DatabaseSync(":memory:");
    db.exec(`PRAGMA foreign_keys = ON;${SCHEMA_SQL}`);
    const records = [
      makeTestRecord({
        id: "tech:strong-tag",
        name: "Wind Kit",
        tags: ["zephyr"],
        summary: "helper kit",
        categories: ["data"],
      }),
      makeTestRecord({
        id: "tech:weak-body",
        name: "Quiet Tool",
        summary: "quiet helper",
        _body: "zephyr internals with quasar traces",
      }),
      makeTestRecord({
        id: "tech:weak-summary",
        name: "Plain Tool",
        summary: "zephyr friendly helper with quasar notes",
      }),
    ];
    db.exec("BEGIN");
    for (const r of records) for (const s of insertsForRecord(r)) db.exec(s);
    db.exec("COMMIT");
    db.exec(FTS_POPULATE_SQL);

    const handle: CatalogDb = { db };
    const sqlite = searchCatalogWithMeta(handle, { query: "zephyr", limit: 5 });
    const core = searchResourcesWithMeta(records, { query: "zephyr", limit: 5 });
    expect(parityShape(sqlite as ParityResult)).toEqual(parityShape(core));
    expect(sqlite.items.map((i) => i.record.id)).toEqual([
      "tech:strong-tag",
      "tech:weak-summary",
      "tech:weak-body",
    ]);
    expect(sqlite.match_summary).toEqual({ exact: 0, strong: 1, weak: 2 });
    expect(sqlite.weak_only).toBe(false);
    expect(handle.cache?.records).toBeUndefined();

    const weakOnly = searchCatalogWithMeta(handle, { query: "quasar", limit: 5 });
    const coreWeakOnly = searchResourcesWithMeta(records, { query: "quasar", limit: 5 });
    expect(parityShape(weakOnly as ParityResult)).toEqual(parityShape(coreWeakOnly));
    expect(weakOnly.items.every((i) => i.match === "weak")).toBe(true);
    expect(weakOnly.match_summary).toEqual({ exact: 0, strong: 0, weak: 2 });
    expect(weakOnly.weak_only).toBe(true);
    db.close();
  });

  it("omits match labels for filter-only listings", () => {
    const { db } = parityFixture();
    const handle: CatalogDb = { db };
    const result = searchCatalogWithMeta(handle, { category: "data-storage", limit: 5 });
    expect(result.total).toBe(1);
    expect(result.items[0]?.match).toBeUndefined();
    expect(result.items[0] && "match" in result.items[0]).toBe(false);
    expect(result.match_summary).toEqual({ exact: 0, strong: 0, weak: 0 });
    expect(result.weak_only).toBe(false);
    db.close();
  });

  it("plain-token search falls back to a full scan on a legacy DB without FTS", () => {
    const db = new DatabaseSync(":memory:");
    db.exec("CREATE TABLE resources (id TEXT PRIMARY KEY, json TEXT NOT NULL);");
    const rec = makeTestRecord({
      id: "tech:legacy-alpha",
      name: "Legacy Alpha",
      summary: "alpha legacy tool",
    });
    db.prepare("INSERT INTO resources (id, json) VALUES (?, ?)").run(rec.id, JSON.stringify(rec));
    const handle: CatalogDb = { db };
    const result = searchCatalogWithMeta(handle, { query: "alpha", limit: 5 });
    expect(result.items.map((i) => i.record.id)).toEqual(["tech:legacy-alpha"]);
    expect(handle.cache?.searchRecords ?? handle.cache?.records).toHaveLength(1);
    db.close();
  });

  it("reuses parsed record identities and FTS/LIKE results across warm searches", () => {
    const handle: CatalogDb = { db: memDb() };
    const first = getResource(handle, "tech:alpha");
    const second = getResource(handle, "tech:alpha");
    expect(first).not.toBeNull();
    // Same object identity: core WeakMap caches (prepared/index) stay warm.
    expect(second).toBe(first);

    const a = searchFts(handle, "alpha", 10);
    const b = searchFts(handle, "alpha", 10);
    expect(b).toBe(a);
  });

  it("runs offline 256-bit binary semantic search and RRF hybrid fusion", () => {
    const db = new DatabaseSync(":memory:");
    db.exec(`PRAGMA foreign_keys = ON;${SCHEMA_SQL}`);
    const stmts = prepareInsertStatements(db);
    const turso = makeTestRecord({
      id: "tech:turso",
      name: "Turso",
      summary: "Serverless SQLite edge database with libSQL branching",
      categories: ["databases"],
      tags: ["sqlite", "edge", "libsql"],
    });
    const stripe = makeTestRecord({
      id: "tech:stripe",
      name: "Stripe",
      summary: "Payments and subscription billing platform",
      categories: ["payments"],
      tags: ["billing", "checkout"],
    });
    insertRecord(stmts, turso);
    insertResourceFts(stmts, 1, turso);
    insertRecord(stmts, stripe);
    insertResourceFts(stmts, 2, stripe);
    const handle: CatalogDb = { db };

    const sem = searchSemanticVectors(handle, "embedded edge sqlite branching database", 5);
    expect(sem.length).toBeGreaterThanOrEqual(1);
    expect(sem[0]?.id).toBe("tech:turso");

    const hybrid = hybridSearchCatalog(handle, "serverless sqlite edge", 5);
    expect(hybrid[0]?.id).toBe("tech:turso");
    db.close();

    // Legacy DB without vec_bin column degrades cleanly to []
    const legacy = new DatabaseSync(":memory:");
    legacy.exec("CREATE TABLE resources (id TEXT PRIMARY KEY, json TEXT NOT NULL);");
    expect(searchSemanticVectors({ db: legacy }, "sqlite", 5)).toEqual([]);
    legacy.close();
  });
});
