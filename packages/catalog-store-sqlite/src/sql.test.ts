import type { CatalogRecord } from "@toolchain-run/catalog-schema";
import { describe, expect, it } from "vitest";
import { buildSqlDump, insertsForRecord, SCHEMA_SQL } from "./sql";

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
