import { existsSync } from "node:fs";
import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { describe, expect, it } from "vitest";
import type { FetchFn } from "./draft-dependency-edges";
import {
  buildFile,
  buildNpmIndex,
  collectEdges,
  edgesForRecord,
  librarySpecAllowsDependencies,
  MAX_EDGES_PER_RECORD,
  parseCliArgs,
  RELATION_CANDIDATE,
  registryUrl,
  resolveLatestStableVersion,
  runExitDecision,
  STATUS_CANDIDATE,
  selectRecords,
  sourcePackageName,
  specDependenciesFieldExists,
  VALID_RELATIONS,
  VALID_STATUSES,
} from "./draft-dependency-edges";

const OBSERVED_AT = "2026-12-13";

function makeRecord(overrides: Record<string, unknown> = {}): CatalogRecord {
  return {
    id: "tech:example",
    name: "Example",
    kind: "library",
    spec: { package_ecosystem: "npm", package_name: "example" },
    links: { documentation: null },
    license: { spdx: null, status: "unknown", evidence_ids: [] },
    versions: { scheme: "semver", latest_stable: null, tracked_majors: [] },
    relationships: [],
    profile: { compatibility: [] },
    ...overrides,
  } as unknown as CatalogRecord;
}

function npmRecord(id: string, packageName: string, overrides: Record<string, unknown> = {}) {
  return makeRecord({
    id,
    spec: { package_ecosystem: "npm", package_name: packageName },
    ...overrides,
  });
}

/** Registry doc with one latest version carrying the given dependencies. */
function registryDoc(dependencies: Record<string, unknown>, version = "1.2.3") {
  return {
    name: "fixture",
    "dist-tags": { latest: version },
    versions: { [version]: { name: "fixture", version, dependencies } },
  };
}

describe("draft-dependency-edges", () => {
  it("encodes scoped names and uses the verified schema relation/status", () => {
    expect(registryUrl("@scope/pkg")).toBe("https://registry.npmjs.org/%40scope%2Fpkg");
    expect(VALID_RELATIONS).toContain(RELATION_CANDIDATE);
    expect(RELATION_CANDIDATE).toBe("requires");
    expect(VALID_STATUSES).toContain(STATUS_CANDIDATE);
    expect(STATUS_CANDIDATE).toBe("unknown");
  });

  it("sourcePackageName requires npm ecosystem + package_name", () => {
    expect(sourcePackageName(npmRecord("tech:a", "a-pkg"))).toBe("a-pkg");
    expect(
      sourcePackageName(makeRecord({ spec: { package_ecosystem: "PyPI", package_name: "a-pkg" } })),
    ).toBeNull();
    expect(sourcePackageName(makeRecord({ spec: { package_ecosystem: "npm" } }))).toBeNull();
  });

  it("buildNpmIndex mixes external_ids npm names with npm spec names, not other ecosystems", () => {
    const index = buildNpmIndex([
      npmRecord("tech:a", "a-pkg"),
      makeRecord({
        id: "tech:py",
        spec: { package_ecosystem: "PyPI", package_name: "py-pkg" },
        external_ids: { npm_package: "ext-pkg" },
      }),
      makeRecord({ id: "tech:ext", external_ids: { npm_package: "ext-pkg" } }),
    ]);
    expect(index.get("a-pkg")).toEqual(["tech:a"]);
    expect(index.get("py-pkg")).toBeUndefined();
    expect(index.get("ext-pkg")).toEqual(["tech:ext", "tech:py"]);
  });

  it("selectRecords: npm + package_name only, popularity-primary, limit-capped", () => {
    const records = [
      npmRecord("tech:aaa", "aaa-pkg"),
      npmRecord("tech:zzz", "zzz-pkg"),
      makeRecord({ id: "tech:py", spec: { package_ecosystem: "PyPI", package_name: "py-pkg" } }),
      makeRecord({ id: "tech:noname", spec: { package_ecosystem: "npm" } }),
    ];
    const popularity = new Map([["tech:zzz", { collections: 3, playbooks: 0, evals: 0 }]]);
    expect(selectRecords(records, 20, popularity).map((r) => r.id)).toEqual([
      "tech:zzz",
      "tech:aaa",
    ]);
    expect(selectRecords(records, 1, popularity).map((r) => r.id)).toEqual(["tech:zzz"]);
    // No popularity map: deterministic id order at equal score.
    expect(selectRecords(records, 20).map((r) => r.id)).toEqual(["tech:aaa", "tech:zzz"]);
  });

  it("resolveLatestStableVersion: stable dist-tag wins; prerelease/missing falls back to highest stable", () => {
    const doc = {
      "dist-tags": { latest: "3.0.0-beta.1" },
      versions: {
        "1.0.0": { dependencies: { old: "^1" } },
        "2.3.1": { dependencies: { zod: "^3.0.0" } },
        "3.0.0-beta.1": { dependencies: { beta: "^3" } },
      },
    };
    expect(resolveLatestStableVersion(doc)?.version).toBe("2.3.1");
    expect(resolveLatestStableVersion(doc)?.dependencies).toEqual([
      { name: "zod", range: "^3.0.0" },
    ]);

    const stableTag = { ...doc, "dist-tags": { latest: "1.0.0" } };
    expect(resolveLatestStableVersion(stableTag)?.version).toBe("1.0.0");

    const noTag = { versions: { "0.9.0": {}, "1.0.0": {} } };
    expect(resolveLatestStableVersion(noTag)?.version).toBe("1.0.0");
    expect(resolveLatestStableVersion(noTag)?.dependencies).toEqual([]);

    expect(resolveLatestStableVersion({ versions: { "1.0.0-beta.1": {} } })).toBeNull();
    expect(resolveLatestStableVersion("nope")).toBeNull();
    expect(resolveLatestStableVersion({})).toBeNull();
  });

  it("maps registry dependencies to catalog records with exact evidence notes and ranges", () => {
    const a = npmRecord("tech:a", "a-pkg");
    const b = npmRecord("tech:b", "b-pkg");
    const c = makeRecord({ id: "tech:c", external_ids: { npm_package: "@scope/c" } });
    const index = buildNpmIndex([a, b, c]);
    const { edges, stats } = edgesForRecord(
      a,
      registryDoc({ "b-pkg": "^2.0.0", "@scope/c": ">=1 <3 || ^4", "not-in-catalog": "*" }),
      index,
    );
    expect(stats).toEqual({
      dependencies_seen: 3,
      ambiguous_skipped: 0,
      unmatched_dependencies: 1,
      self_skipped: 0,
      existing_skipped: 0,
      duplicate_skipped: 0,
      capped_skipped: 0,
    });
    // Sorted by dependency name: "@scope/c" before "b-pkg".
    expect(edges).toEqual([
      {
        record_id: "tech:a",
        target_id: "tech:c",
        relation_candidate: "requires",
        status_candidate: "unknown",
        evidence_note: "npm registry dependencies of a-pkg@1.2.3: >=1 <3 || ^4",
        source_url: "https://registry.npmjs.org/a-pkg",
        package_name: "a-pkg",
        dependency_name: "@scope/c",
        dependency_range: ">=1 <3 || ^4",
      },
      {
        record_id: "tech:a",
        target_id: "tech:b",
        relation_candidate: "requires",
        status_candidate: "unknown",
        evidence_note: "npm registry dependencies of a-pkg@1.2.3: ^2.0.0",
        source_url: "https://registry.npmjs.org/a-pkg",
        package_name: "a-pkg",
        dependency_name: "b-pkg",
        dependency_range: "^2.0.0",
      },
    ]);
  });

  it("skips ambiguous npm names (multiple owners) and counts them", () => {
    const a = npmRecord("tech:a", "a-pkg");
    const t1 = npmRecord("tech:typescript", "typescript");
    const t2 = npmRecord("tech:typescript-compiler", "typescript");
    const { edges, stats } = edgesForRecord(
      a,
      registryDoc({ typescript: "^5.0.0" }),
      buildNpmIndex([a, t1, t2]),
    );
    expect(edges).toEqual([]);
    expect(stats.ambiguous_skipped).toBe(1);
    expect(stats.dependencies_seen).toBe(1);
  });

  it("excludes self and existing edges (any relation, incl. profile compatibility)", () => {
    const a = npmRecord("tech:a", "a-pkg", {
      relationships: [{ target_id: "tech:b", relation: "works_with" }],
      profile: { compatibility: [{ target_id: "tech:c", relation: "alternative_to" }] },
    });
    const records = [a, npmRecord("tech:b", "b-pkg"), npmRecord("tech:c", "c-pkg")];
    const { edges, stats } = edgesForRecord(
      a,
      registryDoc({ "a-pkg": "*", "b-pkg": "^1", "c-pkg": "^1" }),
      buildNpmIndex(records),
    );
    expect(edges).toEqual([]);
    expect(stats.self_skipped).toBe(1);
    expect(stats.existing_skipped).toBe(2);
  });

  it("preserves range strings verbatim (trimmed/collapsed), defaults non-string ranges to *", () => {
    const a = npmRecord("tech:a", "a-pkg");
    const records = [
      a,
      npmRecord("tech:b", "b-pkg"),
      npmRecord("tech:c", "c-pkg"),
      npmRecord("tech:d", "d-pkg"),
    ];
    const { edges } = edgesForRecord(
      a,
      registryDoc({ "b-pkg": "  ^1.0.0   ||  ~2.0.0 ", "c-pkg": "workspace:*", "d-pkg": 42 }),
      buildNpmIndex(records),
    );
    expect(edges.map((e) => [e.dependency_name, e.dependency_range])).toEqual([
      ["b-pkg", "^1.0.0 || ~2.0.0"],
      ["c-pkg", "workspace:*"],
      ["d-pkg", "*"],
    ]);
    expect(edges[1]?.evidence_note).toBe("npm registry dependencies of a-pkg@1.2.3: workspace:*");
  });

  it("dedupes duplicate targets under two dep names and caps at 20, name-sorted", () => {
    const a = npmRecord("tech:a", "a-pkg");
    const depNames = Array.from({ length: 25 }, (_, i) => `dep-${String(i).padStart(2, "0")}`);
    const targets = depNames.map((name, i) => npmRecord(`tech:t${i}`, name));
    const dependencies: Record<string, string> = {};
    // Insert reversed: output cap must keep the first 20 alphabetically.
    for (const name of [...depNames].reverse()) dependencies[name] = "^1";
    const { edges, stats } = edgesForRecord(
      a,
      registryDoc(dependencies),
      buildNpmIndex([a, ...targets]),
    );
    expect(edges).toHaveLength(MAX_EDGES_PER_RECORD);
    expect(stats.capped_skipped).toBe(5);
    expect(edges.map((e) => e.dependency_name)).toEqual(depNames.slice(0, 20));

    // Same target reachable via spec name and external name: one edge.
    const dual = makeRecord({
      id: "tech:dual",
      spec: { package_ecosystem: "npm", package_name: "dual-pkg" },
      external_ids: { npm_package: "dual-alias" },
    });
    const dup = edgesForRecord(
      a,
      registryDoc({ "dual-pkg": "^1", "dual-alias": "^2" }),
      buildNpmIndex([a, dual]),
    );
    expect(dup.edges).toHaveLength(1);
    expect(dup.edges[0]?.dependency_name).toBe("dual-alias");
    expect(dup.stats.duplicate_skipped).toBe(1);
  });

  it("zero-dependency latest version succeeds with no edges; malformed docs throw per-record", () => {
    const a = npmRecord("tech:a", "a-pkg");
    const index = buildNpmIndex([a]);
    const ok = edgesForRecord(a, registryDoc({}, "2.0.0"), index);
    expect(ok.edges).toEqual([]);
    expect(ok.stats.dependencies_seen).toBe(0);
    expect(() => edgesForRecord(a, { versions: {} }, index)).toThrow(/no stable version/);
    expect(() => edgesForRecord(a, "junk", index)).toThrow(/no stable version/);
  });

  it("collectEdges fetches sequentially in popularity order, continues past errors, sorts output", async () => {
    const a = npmRecord("tech:aaa", "aaa-pkg");
    const b = npmRecord("tech:bbb", "bbb-pkg");
    const c = npmRecord("tech:ccc", "ccc-pkg");
    // tech:aaa is popular so it is fetched first despite later id order in output.
    const popularity = new Map([["tech:aaa", { collections: 2, playbooks: 0, evals: 0 }]]);
    const calls: string[] = [];
    const signals: unknown[] = [];
    const fetchFn: FetchFn = async (input, init) => {
      calls.push(input);
      signals.push(init?.signal);
      if (input.endsWith("/bbb-pkg")) return { ok: false, status: 404, json: async () => ({}) };
      if (input.endsWith("/ccc-pkg")) throw new Error(`network\nblip ${"x".repeat(400)}`);
      return { ok: true, status: 200, json: async () => registryDoc({ "ccc-pkg": "^1" }) };
    };

    const { edges, errors, summary } = await collectEdges([c, b, a], {
      fetchFn,
      limit: 20,
      observedAt: OBSERVED_AT,
      popularity,
    });

    expect(calls).toEqual([
      "https://registry.npmjs.org/aaa-pkg",
      "https://registry.npmjs.org/bbb-pkg",
      "https://registry.npmjs.org/ccc-pkg",
    ]);
    expect(signals.every((s) => s instanceof AbortSignal)).toBe(true);
    expect(edges.map((e) => `${e.record_id}->${e.target_id}`)).toEqual(["tech:aaa->tech:ccc"]);
    expect(errors.map((e) => e.record_id)).toEqual(["tech:bbb", "tech:ccc"]);
    expect(errors[0]).toEqual({
      record_id: "tech:bbb",
      package_name: "bbb-pkg",
      source_url: "https://registry.npmjs.org/bbb-pkg",
      reason: "HTTP 404",
    });
    // Persisted error text: single-line, capped at 300 chars.
    expect(errors[1]?.reason).not.toContain("\n");
    expect(errors[1]?.reason.length).toBeLessThanOrEqual(300);

    expect(summary).toMatchObject({
      observed_at: OBSERVED_AT,
      limit: 20,
      selected: 3,
      succeeded: 1,
      failed: 2,
      records_with_edges: 1,
      edges_total: 1,
      dependencies_seen: 1,
      top_hubs: [{ target_id: "tech:ccc", edges: 1 }],
    });
    expect(runExitDecision(summary)).toMatchObject({ exitCode: 0, partial: true });
  });

  it("library spec check: additionalProperties:false without dependencies does not allow the field", () => {
    expect(
      librarySpecAllowsDependencies({
        additionalProperties: false,
        properties: { package_name: { type: "string" } },
      }),
    ).toBe(false);
    expect(
      librarySpecAllowsDependencies({
        additionalProperties: false,
        properties: { dependencies: { type: "object" } },
      }),
    ).toBe(true);
    expect(librarySpecAllowsDependencies({ properties: {} })).toBe(true);
    expect(librarySpecAllowsDependencies({ additionalProperties: true, properties: {} })).toBe(
      true,
    );
    expect(librarySpecAllowsDependencies(null)).toBe(false);
    expect(librarySpecAllowsDependencies("nope")).toBe(false);

    // Real schema on disk (when present in the repo) must agree: no spec.dependencies.
    if (existsSync("knowledge/schemas/kinds/library.schema.json")) {
      expect(specDependenciesFieldExists()).toBe(false);
    }
    expect(specDependenciesFieldExists("/definitely/missing/library.schema.json")).toBe(false);
  });

  it("buildFile: _meta flag gates spec_dependency_drafts in the single output", async () => {
    const a = npmRecord("tech:a", "a-pkg");
    const b = npmRecord("tech:b", "b-pkg");
    const fetchFn: FetchFn = async () => ({
      ok: true,
      status: 200,
      json: async () => registryDoc({ "b-pkg": "^1" }),
    });
    const allowed = await collectEdges([a, b], {
      fetchFn,
      limit: 20,
      observedAt: OBSERVED_AT,
      specDependenciesAllowed: true,
    });
    const fileAllowed = buildFile({
      observedAt: OBSERVED_AT,
      summary: allowed.summary,
      edges: allowed.edges,
      errors: allowed.errors,
      specDependenciesFieldExists: true,
      specDependencyDrafts: allowed.specDependencyDrafts,
    });
    expect(fileAllowed._meta.spec_dependencies_field_exists).toBe(true);
    expect(fileAllowed.spec_dependency_drafts).toHaveLength(2);
    expect(fileAllowed.spec_dependency_drafts?.[0]?.dependencies).toEqual({ "b-pkg": "^1" });

    const denied = await collectEdges([a, b], {
      fetchFn,
      limit: 20,
      observedAt: OBSERVED_AT,
      specDependenciesAllowed: false,
    });
    const fileDenied = buildFile({
      observedAt: OBSERVED_AT,
      summary: denied.summary,
      edges: denied.edges,
      errors: denied.errors,
      specDependenciesFieldExists: false,
    });
    expect(fileDenied._meta.spec_dependencies_field_exists).toBe(false);
    expect(fileDenied.spec_dependency_drafts).toBeUndefined();
  });

  it("parses --limit/--out with default 100, clamps to 500, rejects bad values", () => {
    expect(parseCliArgs([])).toEqual({
      limit: 100,
      offset: 0,
      outDir: "staging/dependency-edges",
      help: false,
    });
    expect(parseCliArgs(["--limit", "7", "--out=staging/x"])).toEqual({
      limit: 7,
      offset: 0,
      outDir: "staging/x",
      help: false,
    });
    expect(parseCliArgs(["--limit=9999"]).limit).toBe(500);
    expect(() => parseCliArgs(["--limit", "0"])).toThrow(/positive integer/);
    expect(() => parseCliArgs(["--limit"])).toThrow(/requires a value/);
    expect(() => parseCliArgs(["--nope"])).toThrow(/unknown argument/);
  });

  it("parses --offset and rejects negative/non-integer values", () => {
    expect(parseCliArgs(["--offset", "500"]).offset).toBe(500);
    expect(parseCliArgs(["--offset=0"]).offset).toBe(0);
    expect(() => parseCliArgs(["--offset", "-1"])).toThrow(/non-negative integer/);
    expect(() => parseCliArgs(["--offset", "1.5"])).toThrow(/non-negative integer/);
    expect(() => parseCliArgs(["--offset"])).toThrow(/requires a value/);
  });

  it("selectRecords: offset skips ranked records before capping", () => {
    const records = [
      npmRecord("tech:aaa", "aaa-pkg"),
      npmRecord("tech:bbb", "bbb-pkg"),
      npmRecord("tech:ccc", "ccc-pkg"),
    ];
    expect(selectRecords(records, 20, new Map(), 1).map((r) => r.id)).toEqual([
      "tech:bbb",
      "tech:ccc",
    ]);
    expect(selectRecords(records, 1, new Map(), 1).map((r) => r.id)).toEqual(["tech:bbb"]);
    expect(selectRecords(records, 20, new Map(), 99)).toEqual([]);
  });

  it("runExitDecision: 1 only when all fetches failed", () => {
    expect(runExitDecision({ succeeded: 0, failed: 3 })).toMatchObject({ exitCode: 1 });
    expect(runExitDecision({ succeeded: 2, failed: 1 })).toMatchObject({
      exitCode: 0,
      partial: true,
    });
    expect(runExitDecision({ succeeded: 0, failed: 0 })).toMatchObject({ exitCode: 0 });
  });
});
