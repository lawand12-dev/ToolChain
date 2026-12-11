import { createRequire } from "node:module";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const { DatabaseSync } = createRequire(`${process.cwd()}/`)("node:sqlite") as {
  DatabaseSync: new (path: string) => import("node:sqlite").DatabaseSync;
};

import { makeTestRecord } from "@toolchain/catalog-core";
import type { CatalogDb } from "@toolchain/catalog-store-sqlite";
import {
  FTS_POPULATE_SQL,
  insertsForCollections,
  insertsForPlaybooks,
  insertsForRecord,
  insertsForRedirects,
  insertsForTaxonomy,
  SCHEMA_SQL,
} from "@toolchain/catalog-store-sqlite";
import { catalogMeta } from "./catalog-meta";
import { jsonSource } from "./source";
import { sqliteSource } from "./source-sqlite";
import {
  changesSinceTool,
  checkCompatibilityTool,
  compareResourcesTool,
  coverageFor,
  evidenceRefs,
  getCollectionTool,
  getCompatibilityTool,
  getPlaybookTool,
  getResource,
  getResources,
  listTaxonomyTool,
  prepareProjectBlueprintTool,
  searchResources,
} from "./tools";

let c: CatalogDb;
let source: ReturnType<typeof sqliteSource>;
beforeAll(() => {
  const db = new DatabaseSync(":memory:");
  db.exec(`PRAGMA foreign_keys = ON;${SCHEMA_SQL}`);
  const a = makeTestRecord({
    id: "tech:alpha",
    name: "Alpha",
    kind: "developer_tool",
    primary_category: "quality-security",
    subcategory: "testing-frameworks",
    summary: "alpha testing tool",
    profile: {
      compatibility: [
        {
          target_id: "tech:beta",
          relation: "works_with",
          status: "verified",
          version_constraint: ">=2",
          conditions: "Tested together",
          evidence_ids: ["ev-1"],
        },
      ],
    },
    _sections: [{ name: "installation-and-setup", file: "alpha.md", body: "npm install alpha" }],
    _version_snapshots: [
      {
        resource_id: "tech:alpha",
        applies_to_major: "1",
        status: "maintenance",
        migration_url: "https://example.org/migrate",
        last_verified_at: "2026-12-01",
        body: "Alpha v1 breaking delta.",
        path: "knowledge/versions/tech-alpha/1.md",
      },
    ],
  });
  const b = makeTestRecord({
    id: "tech:beta",
    name: "Beta",
    kind: "library",
    primary_category: "data-systems",
    subcategory: "orms-query-builders",
    summary: "beta library",
  });
  db.exec("BEGIN");
  for (const r of [a, b]) for (const s of insertsForRecord(r)) db.exec(s);
  for (const s of insertsForRedirects([
    {
      type: "id_alias",
      from_id: "legacy-alpha",
      to_id: "tech:alpha",
      to_path: "knowledge/resources/quality-security/testing-frameworks/alpha.md",
      moved_at: "2026-12-01",
      reason: "Test alias",
    },
  ])) {
    db.exec(s);
  }
  for (const s of insertsForTaxonomy([
    {
      slug: "quality-security",
      label: "Quality & Security",
      description: "Testing and security tools",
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
      summary: "Test collection for MCP verification.",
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
      slug: "multi-tenant-rls",
      title: "Multi-Tenant Isolation with RLS",
      domain: "data-architecture",
      summary: "Prevent cross-tenant leaks with PostgreSQL RLS.",
      symptoms: ["Cross-tenant data exposure"],
      pitfalls: [{ title: "BYPASSRLS", detail: "Avoid superuser connections." }],
      recommended_patterns: ["Use SET LOCAL"],
      related_resource_ids: ["tech:alpha"],
      verification_checklist: ["Test tenant A vs B"],
      sources: [{ label: "Docs", url: "https://example.org/rls" }],
      last_reviewed_at: "2026-12-01",
      body: "# Multi-Tenant RLS",
      path: "knowledge/problems/multi-tenant-rls.md",
    },
  ])) {
    db.exec(s);
  }
  db.exec("COMMIT");
  db.exec(FTS_POPULATE_SQL);
  c = { db };
  source = sqliteSource(c);
});
afterAll(() => c.db.close());

describe("mcp tools v2", () => {
  it("list_taxonomy returns categories, subcategories, and counts", () => {
    const out = listTaxonomyTool(source, "quality-security");
    expect(out.total_resources).toBe(2);
    expect(out.categories[0]?.slug).toBe("quality-security");
    expect(out.categories[0]?.count).toBe(1);
    expect(out.kinds.length).toBe(12);
  });

  it("keeps taxonomy compact by default and expands on request", () => {
    const compact = listTaxonomyTool(source, "quality-security");
    const category = compact.categories[0] as unknown as Record<string, unknown>;
    expect(category["label"]).toBeUndefined();
    expect(category["description"]).toBeUndefined();
    expect(typeof category["subcategories"]).toBe("object");
    expect(Array.isArray(category["subcategories"])).toBe(false);

    const full = listTaxonomyTool(source, "quality-security", "full");
    expect((full.categories[0] as { label?: string }).label).toBeTruthy();
    expect(Array.isArray((full.categories[0] as { subcategories?: unknown }).subcategories)).toBe(
      true,
    );
    expect(JSON.stringify(compact).length).toBeLessThan(JSON.stringify(full).length);
  });

  it("search_resources returns items + meta + match_reasons", () => {
    const out = searchResources(source, { query: "alpha", limit: 5 });
    expect(out.meta.returned).toBe(out.items.length);
    expect(out.meta.total).toBe(1);
    expect(out.meta.has_more).toBe(false);
    expect(out.items[0]?.id).toBe("tech:alpha");
    expect(Array.isArray(out.items[0]?.match_reasons)).toBe(true);
    expect(out.items[0]?.evidence_count).toBeGreaterThan(0);
    const full = searchResources(source, { query: "alpha", limit: 5, detail: "full" });
    expect(full.items[0]?.evidence_ids?.length ?? 0).toBeGreaterThan(0);
    expect(full.items[0]?.matched_fields?.length ?? 0).toBeGreaterThan(0);
  });

  it("search_resources reports empty results and a hint for no matches", () => {
    const out = searchResources(source, { query: "zzznomatch", limit: 5 });
    expect(out.items).toEqual([]);
    expect(out.meta.total).toBe(0);
    expect(out.meta.returned).toBe(0);
    expect(out.meta.has_more).toBe(false);
    expect(out.meta.hint).toBeDefined();
  });

  it("search_resources reports truncation metadata", () => {
    const out = searchResources(source, { limit: 1 });
    expect(out.meta.total).toBe(2);
    expect(out.meta.returned).toBe(1);
    expect(out.meta.has_more).toBe(true);
  });

  it("search_resources clamps limit to 20", () => {
    const out = searchResources(source, { limit: 999 });
    expect(out.items.length).toBeLessThanOrEqual(20);
  });

  it("get_resource supports summary, section, version snapshot, and redirect resolution", () => {
    const summary = getResource(source, "legacy-alpha", {
      detail: "summary",
      softwareVersion: "1",
    });
    expect(summary.found).toBe(true);
    if (summary.found) {
      expect(summary.id).toBe("tech:alpha");
      expect(summary.resolved_from).toBe("legacy-alpha");
      expect(summary.version_snapshot?.applies_to_major).toBe("1");
    }

    const sec = getResource(source, "tech:alpha", {
      detail: "section",
      section: "installation-and-setup",
    });
    expect(sec.found).toBe(true);
    if (sec.found && "body" in sec) {
      expect(sec.body).toContain("npm install alpha");
    }
  });

  it("suggests near misses and recovery actions for unknown ids", () => {
    const out = getResource(source, "alph");
    expect(out.found).toBe(false);
    if (!out.found) {
      expect(out.error_code).toBe("RESOURCE_NOT_FOUND");
      expect(out.did_you_mean).toContain("tech:alpha");
    }
    const section = getResource(source, "tech:alpha", { detail: "section", section: "install" });
    if ("error_code" in section) {
      expect(section.error_code).toBe("SECTION_NOT_FOUND");
      expect(section.did_you_mean).toContain("installation-and-setup");
    }
  });

  it("get_resource not found", () => {
    expect(getResource(source, "nope").found).toBe(false);
  });

  it("lists section names with one-line hints", () => {
    const out = getResource(source, "tech:alpha", { detail: "sections" });
    expect("sections" in out && out.sections.length).toBe(1);
    if ("sections" in out) {
      expect(out.sections[0]?.name).toBe("installation-and-setup");
      expect(out.sections[0]?.hint).toContain("npm install");
    }
  });

  it("get_resources batches summaries and reports missing ids", () => {
    const out = getResources(source, ["tech:alpha", "tech:missing", "tech:alpha"], {
      detail: "summary",
    });
    expect(out.count).toBe(3);
    expect(out.missing_ids).toEqual(["tech:missing"]);
    expect(out.items.filter((item) => item.found === true)).toHaveLength(2);
  });

  it("returns deduped evidence refs and echoes opaque state", () => {
    const refs = evidenceRefs(source, ["tech:alpha", "tech:alpha"]);
    expect(Object.keys(refs).length).toBeGreaterThan(0);
    const out = getResources(source, ["tech:alpha"], { state: "s-1", includeEvidence: true });
    expect((out as { state?: string }).state).toBe("s-1");
    expect(out.evidence).toBeDefined();
  });

  it("compare_resources resolves redirects and reports missing", () => {
    const out = compareResourcesTool(source, ["legacy-alpha", "tech:beta", "missing"]);
    expect(out.ids).toEqual(["tech:alpha", "tech:beta"]);
    expect(out.missing_ids).toEqual(["missing"]);
  });

  it("compare_resources returns a dimension matrix without prose", () => {
    const out = compareResourcesTool(source, ["tech:alpha", "tech:beta"]);
    expect(out.matrix["name"]).toBeUndefined();
    expect(out.identity.map((item) => item.id)).toEqual(["tech:alpha", "tech:beta"]);
    for (const values of Object.values(out.matrix)) {
      expect(values.length).toBe(2);
    }
    expect(JSON.stringify(out)).not.toContain("_sections");
    expect(JSON.stringify(out)).not.toContain("_body");
  });

  it("reports thin subcategory coverage instead of implying a choice", () => {
    const thin = coverageFor(source, "tech:alpha");
    expect(thin.records_in_subcategory).toBe(1);
    expect(thin.comparable).toBe(false);
    expect(thin.last_verified_at).toBeTruthy();
  });

  it("get_compatibility returns edges, multi-hop traversal, shortest path, and change impact", () => {
    const out = getCompatibilityTool(source, "tech:beta");
    expect(out.found).toBe(true);
    if (out.found && "edges" in out && out.edges) {
      expect(
        out.edges.some((e) => e.direction === "incoming" && e.source_id === "tech:alpha"),
      ).toBe(true);
    }
    const trav = getCompatibilityTool(source, "tech:alpha", { depth: 2 });
    expect(
      trav.found &&
        "traversal" in trav &&
        Boolean(trav.traversal?.visited_ids.includes("tech:beta")),
    ).toBe(true);
    const path = getCompatibilityTool(source, "tech:alpha", { pathTo: "tech:beta" });
    expect(path.found && "path_found" in path && path.path_found).toBe(true);
    const imp = getCompatibilityTool(source, "tech:alpha", {
      impactEvent: { event_kind: "security_advisory", advisory_id: "GHSA-test" },
    });
    expect(imp.found && "impact" in imp && Boolean(imp.impact?.source_resource_found)).toBe(true);
  });

  it("check_compatibility gives a binary verdict from the direct edge, gated by versions", () => {
    const ok = checkCompatibilityTool(source, "legacy-alpha", "tech:beta", {
      aVersion: "2.1.0",
      bVersion: "1.0.0",
    });
    expect(ok.found).toBe(true);
    expect(ok.compatible).toBe(true);
    expect(ok.relation).toBe("works_with");
    expect(ok.a_id).toBe("tech:alpha");
    expect(ok.checked_versions).toEqual({ a: "2.1.0", b: "1.0.0" });
    expect(ok.edges).toHaveLength(1);
    expect(ok.edges[0]?.version_check.status).toBe("satisfied");

    const violated = checkCompatibilityTool(source, "tech:alpha", "tech:beta", {
      aVersion: "1.0.0",
    });
    expect(violated.compatible).toBe(false);
    expect(violated.relation).toBe("works_with");
    expect(violated.reason).toContain("violate");
  });

  it("check_compatibility returns null (not false) without a direct edge, and flags missing ids", () => {
    const pairSource = jsonSource({
      records: [
        makeTestRecord({ id: "tech:a", name: "A" }),
        makeTestRecord({
          id: "tech:b",
          name: "B",
          profile: {
            compatibility: [
              {
                target_id: "tech:a",
                relation: "incompatible_with",
                status: "verified",
                conditions: "Never together",
                evidence_ids: ["ev-1"],
              },
            ],
          },
        }),
      ],
      taxonomy: [],
      collections: [],
      playbooks: [],
      redirects: new Map(),
      redirectsRegistry: { schema_version: "1.0.0", redirects: [] },
      skillMarkdown: "",
    });
    const incompatible = checkCompatibilityTool(pairSource, "tech:a", "tech:b");
    expect(incompatible.compatible).toBe(false);
    expect(incompatible.relation).toBe("incompatible_with");

    const noEdgeSource = jsonSource({
      records: [makeTestRecord({ id: "tech:a" }), makeTestRecord({ id: "tech:b" })],
      taxonomy: [],
      collections: [],
      playbooks: [],
      redirects: new Map(),
      redirectsRegistry: { schema_version: "1.0.0", redirects: [] },
      skillMarkdown: "",
    });
    const unknown = checkCompatibilityTool(noEdgeSource, "tech:a", "tech:b");
    expect(unknown.found).toBe(true);
    expect(unknown.compatible).toBeNull();
    expect(unknown.relation).toBeNull();
    expect(unknown.edges).toEqual([]);
    expect(unknown.reason).toContain("no direct edge");

    const missing = checkCompatibilityTool(source, "tech:alpha", "tech:missing");
    expect(missing.found).toBe(false);
    expect(missing.compatible).toBeNull();
    expect(missing.missing_ids).toEqual(["tech:missing"]);
  });

  it("get_collection lists and hydrates curated collections", () => {
    const list = getCollectionTool(source);
    expect("collections" in list && list.collections?.length === 1).toBe(true);
    const one = getCollectionTool(source, "test-kit");
    expect("found" in one && one.found).toBe(true);
  });

  it("prepare_project_blueprint returns deterministic layers and security notes", () => {
    const bp = prepareProjectBlueprintTool(source, {
      description: "TypeScript testing and ORM project",
      languages: ["TypeScript"],
    });
    expect(bp.schema_version).toBe("1.0.0");
    expect(bp.layers.length).toBeGreaterThan(0);
    expect(bp.note).toContain("No universal winner");
  });

  it("get_resource includes version_check when installedVersion is supplied", () => {
    const res = getResource(source, "tech:alpha", {
      detail: "summary",
      installedVersion: "1.2.0",
    });
    expect(res.found).toBe(true);
    if (res.found) {
      expect(res.version_check?.installed_version).toBe("1.2.0");
      expect(res.version_snapshot?.applies_to_major).toBe("1");
    }
  });

  it("diffs a cached snapshot", () => {
    const current = catalogMeta(source);
    expect(changesSinceTool(source, { since: current.version }).changed).toBe(false);
    const out = changesSinceTool(source, {
      since: "sha256:old",
      knownRevisions: { "tech:alpha": 99, "tech:gone": 1 },
    });
    expect(out.changed).toBe(true);
    expect("changed_ids" in out && out.changed_ids).toContain("tech:alpha");
    expect("removed_ids" in out && out.removed_ids).toContain("tech:gone");
    expect("added_ids" in out && out.added_ids).toContain("tech:beta");
    const hint = changesSinceTool(source, { since: "sha256:old" });
    expect("hint" in hint && hint.hint).toBeTruthy();
  });

  it("get_playbook lists, filters by query, and fetches by slug", () => {
    const all = getPlaybookTool(source);
    expect("playbooks" in all && all.playbooks?.length === 1).toBe(true);
    const filtered = getPlaybookTool(source, { query: "tenant rls" });
    expect("playbooks" in filtered && filtered.playbooks?.length === 1).toBe(true);
    const one = getPlaybookTool(source, { slug: "multi-tenant-rls" });
    expect("found" in one && one.found).toBe(true);
    expect("pitfall_titles" in one && one.pitfall_titles.length).toBeGreaterThan(0);
    expect("pitfalls" in one).toBe(false);
    const steps = getPlaybookTool(source, { slug: "multi-tenant-rls", detail: "steps" });
    expect("pitfalls" in steps && steps.pitfalls.length).toBeGreaterThan(0);
    expect("body" in steps).toBe(false);
    const full = getPlaybookTool(source, { slug: "multi-tenant-rls", detail: "full" });
    expect("body" in full && full.body.length).toBeGreaterThan(0);
    const missing = getPlaybookTool(source, { slug: "nope" });
    expect("found" in missing && missing.found === false).toBe(true);
  });
});
