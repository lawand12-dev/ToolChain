import { DatabaseSync } from "node:sqlite";

import type { CatalogRecord } from "@toolchain-run/catalog-schema";
import { describe, expect, it } from "vitest";
import {
  buildSqlDump,
  insertBrandAssets,
  insertCollection,
  insertPlaybook,
  insertRecord,
  insertRedirect,
  insertResourceFts,
  insertsForRecord,
  insertTaxonomy,
  prepareInsertStatements,
  SCHEMA_SQL,
  slimRecordForStorage,
} from "./sql";
import { allRecords, getResource } from "./store";

const rec: CatalogRecord = {
  schema_version: "1.0.0",
  id: "devtool-supabase",
  kind: "developer_tool",
  name: "Supa'base",
  summary: "A sufficiently long summary for testing here.",
  categories: ["baas", "open-source"],
  primary_category: "baas",
  links: { official_site: "https://supabase.com" },
  evidence: [
    {
      id: "ev-x-001",
      claim: "Built on PostgreSQL.",
      source_url: "https://supabase.com/docs",
      source_type: "official_documentation",
      scope: {},
      observed_at: "2026-11-30",
      verification: "verified_from_official_source",
      confidence: "high",
    },
  ],
  license: { spdx: "MIT", status: "verified", evidence_ids: [] },
  pricing: {
    summary: null,
    model: "free_tier",
    source_url: null,
    checked_at: null,
    evidence_ids: [],
    status: "unknown",
  },
  lifecycle: { status: "active", checked_at: "2026-11-30" },
  profile: {
    compatibility: [
      { target_id: "lib-postgresql", relation: "works_with", status: "verified", evidence_ids: [] },
    ],
  },
  _body: "body",
  _sections: [{ name: "overview", file: "01-overview.md", body: "x" }],
};

describe("SQL generation", () => {
  it("schema includes tables + FTS5", () => {
    expect(SCHEMA_SQL).toContain("CREATE TABLE IF NOT EXISTS resources");
    expect(SCHEMA_SQL).toContain("USING fts5");
  });

  it("escapes single quotes", () => {
    const sql = insertsForRecord(rec).join("\n");
    expect(sql).toContain("Supa''base");
    expect(sql).not.toContain("Supa'base',");
  });

  it("inserts categories + evidence + compatibility + sections", () => {
    const sql = insertsForRecord(rec).join("\n");
    expect(sql).toContain("INSERT INTO categories");
    expect(sql).toContain("INSERT INTO evidence");
    expect(sql).toContain("INSERT INTO compatibility");
    expect(sql).toContain("INSERT INTO sections");
    expect(sql).toContain("lib-postgresql");
  });

  it("emits NULL for missing optional values", () => {
    const r2 = { ...rec, license: { spdx: null, status: "unknown" as const, evidence_ids: [] } };
    const sql = insertsForRecord(r2).join("\n");
    expect(sql).toContain("NULL");
  });

  it("buildSqlDump wraps with schema + pragma", () => {
    const dump = buildSqlDump([rec]);
    expect(dump).toContain("PRAGMA foreign_keys = ON;");
    expect(dump).toContain("CREATE TABLE IF NOT EXISTS resources");
    expect(dump).toContain("INSERT INTO resources");
  });
});

describe("prepared insert statements", () => {
  function openDb() {
    const db = new DatabaseSync(":memory:");
    db.exec(SCHEMA_SQL);
    return db;
  }

  it("inserts a record with bound parameters (quotes preserved)", () => {
    const db = openDb();
    const stmts = prepareInsertStatements(db);
    insertRecord(stmts, rec);
    const row = db
      .prepare("SELECT name, primary_category, license_spdx, pricing_model FROM resources")
      .get();
    expect(row).toMatchObject({
      name: "Supa'base",
      primary_category: "baas",
      license_spdx: "MIT",
      pricing_model: "free_tier",
    });
    expect(db.prepare("SELECT COUNT(*) AS n FROM categories").get()).toMatchObject({ n: 2 });
    expect(db.prepare("SELECT COUNT(*) AS n FROM evidence").get()).toMatchObject({ n: 1 });
    expect(db.prepare("SELECT COUNT(*) AS n FROM sections").get()).toMatchObject({ n: 1 });
    const compat = db
      .prepare("SELECT version_constraint, evidence_ids_json FROM compatibility")
      .get();
    expect(compat).toMatchObject({ version_constraint: null, evidence_ids_json: "[]" });
    db.close();
  });

  it("maps empty-string optionals to NULL, matching sqlStringOrNull", () => {
    const db = openDb();
    const stmts = prepareInsertStatements(db);
    insertRecord(stmts, {
      ...rec,
      id: "devtool-empty",
      primary_category: "",
      license: { spdx: "", status: "unknown" as const, evidence_ids: [] },
      links: { official_site: "" },
      _body: undefined,
    });
    const row = db
      .prepare("SELECT primary_category, license_spdx, official_site, body FROM resources")
      .get();
    expect(row).toMatchObject({
      primary_category: null,
      license_spdx: null,
      official_site: null,
      body: "",
    });
    db.close();
  });

  it("inserts redirect/collection/taxonomy/playbook rows", () => {
    const db = openDb();
    const stmts = prepareInsertStatements(db);
    insertRedirect(stmts, {
      type: "id_alias",
      from_id: "",
      to_id: "devtool-supabase",
      to_path: "supabase",
      moved_at: "2026-01-01",
      reason: "alias",
    });
    insertCollection(stmts, {
      schema_version: "1.0.0",
      slug: "stack-x",
      title: "Stack X",
      collection_type: "use_case",
      summary: "A stack.",
      maintained_by: "team",
      last_reviewed_at: "2026-01-01",
      members: [],
    });
    insertTaxonomy(stmts, {
      slug: "baas",
      label: "BaaS",
      description: "Backends.",
      include: "",
      exclude: "",
      subcategories: [],
    });
    insertPlaybook(stmts, {
      schema_version: "1.0.0",
      slug: "pb-x",
      title: "PB X",
      domain: "dev",
      summary: "A playbook.",
      symptoms: [],
      pitfalls: [],
      recommended_patterns: [],
      related_resource_ids: [],
      verification_checklist: [],
      sources: [],
      last_reviewed_at: "2026-01-01",
      body: "body",
      path: "pb-x.md",
    });
    expect(db.prepare("SELECT from_id FROM redirects").get()).toMatchObject({ from_id: null });
    expect(db.prepare("SELECT COUNT(*) AS n FROM collections").get()).toMatchObject({ n: 1 });
    expect(db.prepare("SELECT COUNT(*) AS n FROM taxonomy").get()).toMatchObject({ n: 1 });
    expect(db.prepare("SELECT COUNT(*) AS n FROM playbooks").get()).toMatchObject({ n: 1 });
    db.close();
  });

  it("inserts brand assets in sorted order with registry fallbacks", () => {
    const db = openDb();
    const stmts = prepareInsertStatements(db);
    insertBrandAssets(stmts, {
      schema_version: "1.1.0",
      source: "ctx",
      verified_at: "2026-01-01",
      icons: {
        "devtool-supabase": { url: "https://x/icon.png", mode: "opaque" },
        "aaa-first": {
          url: "https://x/a.png",
          mode: "light",
          source_provider: "",
          context_dev_request_id: "req-1",
          verified_at: null,
        },
      },
    });
    const ids = db
      .prepare("SELECT resource_id FROM brand_assets ORDER BY rowid")
      .all()
      .map((r) => r["resource_id"]);
    expect(ids).toEqual(["aaa-first", "devtool-supabase"]);
    // "" provider stays empty -> NULL (no fallback); missing provider falls back to registry source.
    expect(
      db
        .prepare("SELECT provider, verified_at FROM brand_assets WHERE resource_id = 'aaa-first'")
        .get(),
    ).toMatchObject({
      provider: null,
      verified_at: "2026-01-01",
    });
    expect(
      db.prepare("SELECT provider FROM brand_assets WHERE resource_id = 'devtool-supabase'").get(),
    ).toMatchObject({ provider: "ctx" });
    db.close();
  });

  it("inserts an FTS row keyed by resources.rowid", () => {
    const db = openDb();
    const stmts = prepareInsertStatements(db);
    insertRecord(stmts, rec);
    const { rowid } = db.prepare("SELECT rowid FROM resources WHERE id = ?").get(rec.id) as {
      rowid: number;
    };
    insertResourceFts(stmts, rowid, rec);
    const ftsHit = db
      .prepare("SELECT rowid FROM resources_fts WHERE resources_fts MATCH '\"baas\"'")
      .get() as { rowid: number } | undefined;
    expect(ftsHit?.rowid).toBe(rowid);
    db.close();
  });

  it("persists v2.1 target_ecosystems and agent capability flags into indexed tables", () => {
    const db = openDb();
    const stmts = prepareInsertStatements(db);
    const v21Rec: CatalogRecord = {
      ...rec,
      id: "tech:linear",
      target_ecosystems: ["polyglot"],
      manifest_file: "none",
      lock_in: { level: "medium", self_hostable: false },
      agent_access: {
        mcp_server_id: "mcp:linear",
        mcp_official: true,
        agent_capabilities: ["read", "write", "search"],
      },
    };
    insertRecord(stmts, v21Rec);
    const ecos = db
      .prepare("SELECT ecosystem FROM resource_ecosystems WHERE resource_id = ?")
      .all("tech:linear")
      .map((r) => r["ecosystem"]);
    expect(ecos).toEqual(["polyglot"]);
    const caps = db
      .prepare(
        "SELECT has_official_mcp, mcp_server_id, supports_write, self_hostable, manifest_file FROM resource_capabilities WHERE resource_id = ?",
      )
      .get("tech:linear");
    expect(caps).toMatchObject({
      has_official_mcp: 1,
      mcp_server_id: "mcp:linear",
      supports_write: 1,
      self_hostable: 0,
      manifest_file: "none",
    });
    db.close();
  });

  it("deduplicates profile.compatibility when reconstructible from relationships and hydrates losslessly", () => {
    const edge = {
      target_id: "tech:postgresql",
      relation: "integrates_with" as const,
      status: "verified" as const,
      conditions: "Works directly.",
      evidence_ids: ["ev-x-001"],
    };
    const recWithDup: CatalogRecord = {
      ...rec,
      id: "tech:dup-test",
      relationships: [edge],
      profile: {
        ...rec.profile,
        compatibility: [{ ...edge, version_constraint: null }],
      },
    };
    const slim = slimRecordForStorage(recWithDup);
    expect((slim["profile"] as Record<string, unknown>)["compatibility"]).toBe("__rel_vc_null__");

    const db = openDb();
    const stmts = prepareInsertStatements(db);
    insertRecord(stmts, recWithDup);
    const hydratedOne = getResource({ db }, "tech:dup-test");
    const hydratedAll = allRecords({ db })[0];
    expect(JSON.stringify(hydratedOne)).toBe(JSON.stringify(recWithDup));
    expect(JSON.stringify(hydratedAll)).toBe(JSON.stringify(recWithDup));
    db.close();
  });
});
