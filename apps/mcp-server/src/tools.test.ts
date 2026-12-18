import { createRequire } from "node:module";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const { DatabaseSync } = createRequire(`${process.cwd()}/`)("node:sqlite") as {
  DatabaseSync: new (path: string) => import("node:sqlite").DatabaseSync;
};

import { makeTestRecord } from "@toolchain-run/catalog-core";
import type { CatalogDb } from "@toolchain-run/catalog-store-sqlite";
import {
  FTS_POPULATE_SQL,
  insertsForCollections,
  insertsForPlaybooks,
  insertsForRecord,
  insertsForRedirects,
  insertsForTaxonomy,
  SCHEMA_SQL,
} from "@toolchain-run/catalog-store-sqlite";
import { catalogMeta } from "./catalog-meta";
import { jsonSource } from "./source";
import { sqliteSource } from "./source-sqlite";
import {
  auditMcpConfigsTool,
  changesSinceTool,
  checkCompatibilityTool,
  compareResourcesTool,
  contextPackTool,
  coverageFor,
  evidenceRefs,
  getCollectionTool,
  getCompatibilityTool,
  getDocsHandoffTool,
  getPlaybookTool,
  getResource,
  getResources,
  listTaxonomyTool,
  neverUseForTool,
  pinForTool,
  prepareProjectBlueprintTool,
  searchResources,
  suggestIds,
  verifyCompletionTool,
  vetMcpTool,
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
  it("suggestIds caps typo rescue for overlong unknown ids (CPU DoS guard)", () => {
    const huge = "x".repeat(5000);
    const started = Date.now();
    expect(suggestIds(source, huge)).toEqual([]);
    expect(Date.now() - started).toBeLessThan(1000);
    expect(suggestIds(source, "tech:alpha")).toContain("tech:alpha");
  });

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

  it("search_resources surfaces match confidence in cards and meta", () => {
    const out = searchResources(source, { query: "alpha", limit: 5 });
    expect(out.items[0]?.match).toBe("exact");
    const meta = out.meta as { match_summary?: { exact: number }; weak_only?: boolean };
    expect(meta.match_summary?.exact).toBe(1);
    expect(meta.weak_only).toBe(false);
    const noQuery = searchResources(source, { limit: 5 });
    expect(noQuery.items[0]?.match).toBeUndefined();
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
    const notFound = getCompatibilityTool(source, "alph");
    expect(notFound.found).toBe(false);
    if (!notFound.found) {
      expect(notFound.error_code).toBe("RESOURCE_NOT_FOUND");
      expect(notFound.error).toBe("not found: alph");
      expect(notFound.did_you_mean).toContain("tech:alpha");
      expect(notFound.next_actions).toEqual([
        { tool: "search_resources", args: { query: "alph", limit: 5 } },
      ]);
    }
  });

  it("get_compatibility prioritizes critical relations and bounds high-degree nodes", () => {
    const hub = makeTestRecord({
      id: "tech:hub",
      name: "Hub",
      relationships: [
        ...Array.from({ length: 18 }, (_, i) => ({
          target_id: `tech:plugin-${String(i).padStart(2, "0")}`,
          relation: "works_with" as const,
          status: "verified" as const,
          evidence_ids: ["ev-1"],
        })),
        {
          target_id: "tech:core-dep",
          relation: "requires" as const,
          status: "verified" as const,
          evidence_ids: ["ev-1"],
        },
        {
          target_id: "tech:conflict-lib",
          relation: "incompatible_with" as const,
          status: "verified" as const,
          evidence_ids: ["ev-1"],
        },
        {
          target_id: "tech:alt-hub",
          relation: "alternative_to" as const,
          status: "verified" as const,
          evidence_ids: ["ev-1"],
        },
      ],
    });
    const hubSource = jsonSource({
      records: [hub],
      taxonomy: [],
      collections: [],
      playbooks: [],
      redirects: new Map(),
      redirectsRegistry: { schema_version: "1.0.0", redirects: [] },
      skillMarkdown: "",
    });
    const out = getCompatibilityTool(hubSource, "tech:hub");
    expect(out.found).toBe(true);
    if (out.found && "edges" in out && out.edges) {
      expect(out.total_edges).toBe(21);
      expect(out.returned_edges).toBe(15);
      expect(out.truncated_edges).toBe(true);
      expect(out.edges).toHaveLength(15);
      expect(out.edges[0]?.relation).toBe("incompatible_with");
      expect(out.edges[1]?.relation).toBe("requires");
      expect(out.edges[2]?.relation).toBe("alternative_to");
      expect(out.grouped_counts).toEqual({
        incompatible_with: 1,
        requires: 1,
        alternative_to: 1,
        works_with: 18,
      });
    }
    const larger = getCompatibilityTool(hubSource, "tech:hub", { limit: 25 });
    expect(larger.found && "edges" in larger && larger.edges?.length === 21).toBe(true);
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
    expect(missing.error_code).toBe("RESOURCE_NOT_FOUND");
    expect(missing.error).toBe("not found: tech:missing");
    expect(Array.isArray(missing.did_you_mean)).toBe(true);
    expect(missing.next_actions).toEqual([
      { tool: "search_resources", args: { query: "tech:missing", limit: 5 } },
    ]);
  });

  it("get_collection lists and hydrates curated collections", () => {
    const list = getCollectionTool(source);
    expect("collections" in list && list.collections?.length === 1).toBe(true);
    const one = getCollectionTool(source, "test-kit");
    expect("found" in one && one.found).toBe(true);
    const missing = getCollectionTool(source, "test-ki");
    expect("found" in missing && missing.found === false).toBe(true);
    if ("found" in missing && !missing.found) {
      expect(missing.error).toBe("collection not found: test-ki");
      expect(missing.error_code).toBe("RESOURCE_NOT_FOUND");
      expect(missing.did_you_mean).toContain("test-kit");
      expect(missing.next_actions).toEqual([{ tool: "get_collection", args: {} }]);
    }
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
    const typo = getPlaybookTool(source, { slug: "multi-tenant-rlzz" });
    expect("found" in typo && typo.found === false).toBe(true);
    if ("found" in typo && !typo.found) {
      expect(typo.error).toBe("playbook not found: multi-tenant-rlzz");
      expect(typo.error_code).toBe("RESOURCE_NOT_FOUND");
      expect(typo.did_you_mean).toContain("multi-tenant-rls");
      expect(typo.next_actions).toEqual([{ tool: "get_playbook", args: {} }]);
    }
  });

  it("pin_for, never_use_for, and context_pack wrap the core helpers", () => {
    const clean = makeTestRecord({
      id: "lib:clean-tool",
      name: "Clean Tool",
      primary_category: "testing-quality",
      subcategory: "testing-frameworks",
      categories: ["testing-quality"],
      license: { spdx: "MIT", status: "verified", evidence_ids: [] },
      external_ids: { npm_package: "clean-tool-pkg" },
      versions: {
        scheme: "semver",
        latest_stable: "2.1.0",
        recommended_version: "2.1.0",
        tracked_majors: [{ major: "2", status: "current" }],
      },
    });
    const old = makeTestRecord({
      id: "lib:old-tool",
      name: "Old Tool",
      primary_category: "testing-quality",
      subcategory: "testing-frameworks",
      categories: ["testing-quality"],
      lifecycle: { status: "deprecated", checked_at: "2026-11-30" },
    });
    const pinSource = jsonSource({
      records: [clean, old],
      taxonomy: [],
      collections: [],
      playbooks: [],
      redirects: new Map(),
      redirectsRegistry: { schema_version: "1.0.0", redirects: [] },
      skillMarkdown: "",
    });
    const pin = pinForTool(pinSource, { id: "lib:clean-tool" });
    expect(pin.status).toBe("pass");
    expect(JSON.parse(pin.manifest_snippet ?? "{}")).toEqual({ "clean-tool-pkg": "2.1.0" });

    const never = neverUseForTool(pinSource, { stackIds: ["lib:clean-tool"] });
    expect(never.items.map((i) => i.id)).toEqual(["lib:old-tool"]);

    const pack = contextPackTool(pinSource, {
      task: "TypeScript testing project",
      stackIds: ["lib:clean-tool"],
      lockPins: { "lib:clean-tool": "2.1.0" },
    });
    expect(pack.included_sections[0]).toBe("never-use");
    expect(pack.selected_ids).toEqual(["lib:clean-tool"]);
    expect(pack.pack_markdown).toContain("lib:clean-tool@2.1.0");
  });

  it("vet_mcp reports unknown for an unresolvable server, never safe", () => {
    const empty = jsonSource({
      records: [],
      taxonomy: [],
      collections: [],
      playbooks: [],
      redirects: new Map(),
      redirectsRegistry: { schema_version: "1.0.0", redirects: [] },
      skillMarkdown: "",
    });
    const out = vetMcpTool(empty, { name: "nope-mcp" });
    expect(out.record_id).toBeNull();
    expect(out.verdict).toBe("unknown");
  });

  it("verify_completion aggregates evidence and resolves lock pin ids", () => {
    const empty = jsonSource({
      records: [makeTestRecord({ id: "lib:a", name: "A" })],
      taxonomy: [],
      collections: [],
      playbooks: [],
      redirects: new Map([["alias-a", "lib:a"]]),
      redirectsRegistry: { schema_version: "1.0.0", redirects: [] },
      skillMarkdown: "",
    });
    const out = verifyCompletionTool(empty, {
      claims: ["all tests pass"],
      lock: { pins: [{ id: "alias-a", version: "1.0.0" }] },
      checks: [{ id: "tests", status: "pass" }],
    });
    expect(out.unverified_claims).toEqual([]);
    // No audit evidence supplied, so the verdict stays unknown, never pass.
    expect(out.status).toBe("unknown");

    const failed = verifyCompletionTool(empty, {
      claims: ["tests pass"],
      checks: [{ id: "tests", status: "fail" }],
    });
    expect(failed.status).toBe("fail");
  });

  it("audit_mcp_configs masks secrets and flags unknown servers", () => {
    const empty = jsonSource({
      records: [],
      taxonomy: [],
      collections: [],
      playbooks: [],
      redirects: new Map(),
      redirectsRegistry: { schema_version: "1.0.0", redirects: [] },
      skillMarkdown: "",
    });
    // Assembled at runtime so the repo secret scan does not flag the fixture.
    const secret = ["ghp", "_supersecretvalue1234"].join("");
    const out = auditMcpConfigsTool(empty, [
      {
        path: ".mcp.json",
        content: JSON.stringify({
          mcpServers: {
            mystery: { command: "npx", args: ["mystery-mcp"], env: { GITHUB_TOKEN: secret } },
          },
        }),
      },
    ]);
    const codes = out.findings.map((finding) => finding.code);
    expect(codes).toContain("plaintext-secret");
    expect(codes).toContain("unknown-server");
    expect(JSON.stringify(out)).not.toContain(secret);
  });

  it("get_docs_handoff resolves version_for_context7 precedence and next_call shapes", () => {
    const withId = makeTestRecord({
      id: "lib:with-id",
      name: "With Id",
      external_ids: { context7_id: "/acme/with-id" },
      links: { official_site: "https://example.com", documentation: "https://example.com/docs" },
      versions: {
        scheme: "semver",
        latest_stable: "2.2.0",
        recommended_version: "2.1.0",
        tracked_majors: [{ major: "2", status: "current" }],
      },
    });
    const withoutId = makeTestRecord({
      id: "lib:without-id",
      name: "Without Id",
      versions: {
        scheme: "semver",
        latest_stable: "1.3.0",
        recommended_version: "1.2.0",
        tracked_majors: [{ major: "1", status: "current" }],
      },
    });
    const unversioned = makeTestRecord({
      id: "lib:unversioned",
      name: "Unversioned",
      versions: { scheme: "unversioned", latest_stable: null },
    });
    const handoffSource = jsonSource({
      records: [withId, withoutId, unversioned],
      taxonomy: [],
      collections: [],
      playbooks: [],
      redirects: new Map(),
      redirectsRegistry: { schema_version: "1.0.0", redirects: [] },
      skillMarkdown: "",
    });

    const out = getDocsHandoffTool(
      handoffSource,
      ["lib:with-id", "lib:without-id", "lib:unversioned", "lib:missing"],
      {
        installed_versions: { "lib:with-id": "^2.0.0" },
      },
    );
    expect(out.count).toBe(4);
    expect(out.missing_ids).toEqual(["lib:missing"]);

    const [a, b, c, missing] = out.items;
    // Installed/lock version wins over recommended/latest; separate version arg.
    expect(a?.found).toBe(true);
    if (a?.found) {
      expect(a.version_for_context7).toBe("^2.0.0");
      expect(a.next_call).toEqual({
        tool: "query-docs",
        args: { libraryId: "/acme/with-id", version: "^2.0.0" },
      });
      expect(a).not.toHaveProperty("error");
    }
    // No context7_id: recommended wins, resolve next_call + additive error shape.
    expect(b?.found).toBe(true);
    if (b?.found) {
      expect(b.version_for_context7).toBe("1.2.0");
      expect(b.context7_id).toBeNull();
      expect(b.next_call).toEqual({
        tool: "resolve-library-id",
        args: { libraryName: "Without Id" },
      });
      const bError = (b as { error?: { code: string; message: string } }).error;
      expect(bError).toMatchObject({
        code: "CONTEXT7_ID_MISSING",
        retryable: false,
        next_action: { tool: "resolve-library-id", args: { libraryName: "Without Id" } },
      });
      expect(typeof bError?.message).toBe("string");
    }
    // No versions anywhere: null (= latest for Context7), still resolve-first.
    expect(c?.found).toBe(true);
    if (c?.found) {
      expect(c.version_for_context7).toBeNull();
      expect(c.next_call.tool).toBe("resolve-library-id");
    }
    expect(missing).toEqual({
      id: "lib:missing",
      found: false,
      error_code: "RESOURCE_NOT_FOUND",
      error: "not found: lib:missing",
      did_you_mean: [],
      next_actions: [{ tool: "search_resources", args: { query: "lib:missing", limit: 5 } }],
    });

    // Without installed_versions, recommended beats latest_stable; camelCase alias works.
    const plain = getDocsHandoffTool(handoffSource, ["lib:with-id"], {
      installedVersions: { "lib:with-id": "2.0.9" },
    });
    const [p] = plain.items;
    if (p?.found) expect(p.version_for_context7).toBe("2.0.9");
    const catalog = getDocsHandoffTool(handoffSource, ["lib:with-id"]);
    const [d] = catalog.items;
    if (d?.found) {
      expect(d.version_for_context7).toBe("2.1.0");
      if (d.next_call.tool === "query-docs")
        expect((d.next_call.args as { version?: string }).version).toBe("2.1.0");
    }
  });

  it("get_docs_handoff: context7_id_kind, latest fallback, version omitted when null", () => {
    const kindSource = jsonSource({
      records: [
        makeTestRecord({
          id: "lib:website-docs",
          name: "Website Docs",
          external_ids: { context7_id: "/websites/example-docs" },
          versions: {
            scheme: "semver",
            latest_stable: "3.0.0",
            recommended_version: "2.5.0",
            tracked_majors: [{ major: "3", status: "current" }],
          },
        }),
        makeTestRecord({
          id: "lib:llms-docs",
          name: "Llms Docs",
          external_ids: { context7_id: "/llmstxt/acme/docs" },
          versions: {
            scheme: "semver",
            latest_stable: "1.0.0",
            tracked_majors: [{ major: "1", status: "current" }],
          },
        }),
        makeTestRecord({
          id: "lib:github-docs",
          name: "Github Docs",
          external_ids: { context7_id: "/acme/github-docs" },
          versions: {
            scheme: "semver",
            latest_stable: "4.2.0",
            tracked_majors: [{ major: "4", status: "current" }],
          },
        }),
        makeTestRecord({
          id: "lib:no-version-docs",
          name: "No Version Docs",
          external_ids: { context7_id: "/acme/no-version-docs" },
        }),
        makeTestRecord({ id: "lib:no-id-kind", name: "No Id Kind" }),
      ],
      taxonomy: [],
      collections: [],
      playbooks: [],
      redirects: new Map(),
      redirectsRegistry: { schema_version: "1.0.0", redirects: [] },
      skillMarkdown: "",
    });
    const out = getDocsHandoffTool(kindSource, [
      "lib:website-docs",
      "lib:llms-docs",
      "lib:github-docs",
      "lib:no-version-docs",
      "lib:no-id-kind",
    ]);
    const [website, llms, github, noVersion, noId] = out.items;
    if (website?.found) {
      expect(website.context7_id_kind).toBe("website");
      expect(website.version_for_context7).toBe("2.5.0");
    }
    if (llms?.found) expect(llms.context7_id_kind).toBe("llmstxt");
    if (github?.found) {
      // No recommended_version: latest_stable is the fallback.
      expect(github.context7_id_kind).toBe("github");
      expect(github.version_for_context7).toBe("4.2.0");
      expect(github.next_call).toEqual({
        tool: "query-docs",
        args: { libraryId: "/acme/github-docs", version: "4.2.0" },
      });
    }
    if (noVersion?.found) {
      expect(noVersion.context7_id_kind).toBe("github");
      expect(noVersion.version_for_context7).toBeNull();
      expect(noVersion.next_call).toEqual({
        tool: "query-docs",
        args: { libraryId: "/acme/no-version-docs" },
      });
      if (noVersion.next_call.tool === "query-docs") {
        expect("version" in noVersion.next_call.args).toBe(false);
      }
    }
    if (noId?.found) expect(noId.context7_id_kind).toBe("unknown");
  });
});

describe("MCP persona view slices (RFC 0004)", () => {
  it("supports view slices on get_resource and compare_resources", () => {
    const a = makeTestRecord({
      id: "tech:alpha",
      name: "Alpha DB",
      kind: "database_engine",
      pricing: {
        model: "freemium",
        status: "verified",
        summary: "Free + paid.",
        pricing_traps: ["sso_tax"],
      },
      lock_in: { level: "medium", self_hostable: true },
    });
    const b = makeTestRecord({
      id: "tech:beta",
      name: "Beta Cloud",
      kind: "cloud_service",
      license: { spdx: "Proprietary", status: "verified", evidence_ids: [] },
      pricing: {
        model: "paid",
        status: "verified",
        summary: "Paid tiers.",
        pricing_traps: ["egress_fees"],
      },
      lock_in: { level: "high", self_hostable: false },
    });
    const src = jsonSource({
      records: [a, b],
      taxonomy: [],
      collections: [],
      playbooks: [],
      redirects: new Map(),
      redirectsRegistry: { schema_version: "1.0.0", redirects: [] },
      skillMarkdown: "",
    });

    const founder = getResource(src, "tech:beta", { view: "founder" });
    expect(founder.found).toBe(true);
    if (founder.found && "view" in founder) {
      expect(founder.view).toBe("founder");
      expect((founder.data as Record<string, unknown>)["delivery_model"]).toBe(
        "closed_source_saas",
      );
    }

    const cmp = compareResourcesTool(src, ["tech:alpha", "tech:beta"], undefined, {
      view: "founder",
    });
    expect("view" in cmp && cmp.view).toBe("founder");
    expect(cmp.dimensions).toContain("pricing.pricing_traps");
    expect(cmp.dimensions).toContain("lock_in.level");
  });
});
