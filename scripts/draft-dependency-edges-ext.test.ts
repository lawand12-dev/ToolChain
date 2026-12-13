import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { describe, expect, it } from "vitest";
import { buildNpmIndex, type FetchFn, MAX_EDGES_PER_RECORD } from "./draft-dependency-edges";
import {
  buildExtFile,
  collectExtEdges,
  DEFAULT_LIMIT,
  DEFAULT_OUT_DIR,
  edgesForExtRecord,
  externalPackageName,
  hasSpecPackageName,
  parseCliArgs,
  selectExtRecords,
} from "./draft-dependency-edges-ext";

const OBSERVED_AT = "2026-12-13";

function makeRecord(overrides: Record<string, unknown> = {}): CatalogRecord {
  return {
    id: "tech:example",
    name: "Example",
    kind: "library",
    links: { documentation: null },
    license: { spdx: null, status: "unknown", evidence_ids: [] },
    versions: { scheme: "semver", latest_stable: null, tracked_majors: [] },
    relationships: [],
    profile: { compatibility: [] },
    ...overrides,
  } as unknown as CatalogRecord;
}

/** External-only record: npm identity lives in external_ids, spec has no package_name. */
function extRecord(id: string, packageName: string, overrides: Record<string, unknown> = {}) {
  return makeRecord({
    id,
    external_ids: { npm_package: packageName },
    ...overrides,
  });
}

function npmSpecRecord(id: string, packageName: string, overrides: Record<string, unknown> = {}) {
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

describe("draft-dependency-edges-ext", () => {
  it("externalPackageName reads external_ids.npm_package; hasSpecPackageName sees any spec.package_name", () => {
    expect(externalPackageName(extRecord("mcp:a", "@scope/a"))).toBe("@scope/a");
    expect(externalPackageName(extRecord("mcp:a", "  padded  "))).toBe("padded");
    expect(externalPackageName(makeRecord({ id: "tech:b" }))).toBeNull();
    expect(externalPackageName(extRecord("mcp:a", "   "))).toBeNull();
    expect(hasSpecPackageName(npmSpecRecord("tech:a", "a-pkg"))).toBe(true);
    expect(
      hasSpecPackageName(
        makeRecord({ id: "tech:py", spec: { package_ecosystem: "PyPI", package_name: "py" } }),
      ),
    ).toBe(true);
    expect(hasSpecPackageName(extRecord("mcp:a", "a-pkg"))).toBe(false);
    expect(hasSpecPackageName(makeRecord({ id: "mcp:a", spec: { transports: ["stdio"] } }))).toBe(
      false,
    );
  });

  it("selectExtRecords excludes spec-package records, keeps external-only, popularity-primary", () => {
    const records = [
      extRecord("tech:aaa", "aaa-pkg"),
      extRecord("tech:zzz", "@scope/zzz-pkg", { spec: { transports: ["stdio"] } }),
      // npm spec.package_name: sibling lane's source, never selected here.
      npmSpecRecord("tech:spec", "spec-pkg"),
      // external + npm spec: excluded (has spec.package_name).
      makeRecord({
        id: "tech:both",
        spec: { package_ecosystem: "npm", package_name: "both-pkg" },
        external_ids: { npm_package: "both-ext" },
      }),
      // external + non-npm spec.package_name: still a spec-package record.
      makeRecord({
        id: "tech:pypi",
        spec: { package_ecosystem: "PyPI", package_name: "pypi-pkg" },
        external_ids: { npm_package: "pypi-ext" },
      }),
      makeRecord({ id: "tech:none" }),
      extRecord("tech:blank", "   "),
    ];
    const popularity = new Map([["tech:zzz", { collections: 3, playbooks: 0, evals: 0 }]]);
    expect(selectExtRecords(records, 20, popularity).map((r) => r.id)).toEqual([
      "tech:zzz",
      "tech:aaa",
    ]);
    expect(selectExtRecords(records, 1, popularity).map((r) => r.id)).toEqual(["tech:zzz"]);
    expect(selectExtRecords(records, 20).map((r) => r.id)).toEqual(["tech:aaa", "tech:zzz"]);
    // Offset skips ranked records before capping.
    expect(selectExtRecords(records, 20, popularity, 1).map((r) => r.id)).toEqual(["tech:aaa"]);
    expect(selectExtRecords(records, 20, popularity, 99)).toEqual([]);
  });

  it("maps registry dependencies via npm identities only (spec npm + external), exact evidence notes", () => {
    const src = extRecord("mcp:a", "@scope/a-pkg");
    const specTarget = npmSpecRecord("tech:b", "b-pkg");
    const extTarget = extRecord("tech:c", "@scope/c");
    const pypiOnly = makeRecord({
      id: "tech:py",
      spec: { package_ecosystem: "PyPI", package_name: "py-dep" },
    });
    const index = buildNpmIndex([src, specTarget, extTarget, pypiOnly]);
    // A PyPI package_name must never claim an npm dependency name.
    expect(index.get("py-dep")).toBeUndefined();

    const { edges, stats } = edgesForExtRecord(
      src,
      registryDoc({ "b-pkg": "^2.0.0", "@scope/c": ">=1 <3 || ^4", "py-dep": "*", nope: "*" }),
      index,
    );
    expect(stats).toEqual({
      dependencies_seen: 4,
      ambiguous_skipped: 0,
      unmatched_dependencies: 2,
      self_skipped: 0,
      existing_skipped: 0,
      duplicate_skipped: 0,
      capped_skipped: 0,
    });
    expect(edges).toEqual([
      {
        record_id: "mcp:a",
        target_id: "tech:c",
        relation_candidate: "requires",
        status_candidate: "unknown",
        evidence_note: "npm registry dependencies of @scope/a-pkg@1.2.3: @scope/c >=1 <3 || ^4",
        source_url: "https://registry.npmjs.org/%40scope%2Fa-pkg",
        package_name: "@scope/a-pkg",
        dependency_name: "@scope/c",
        dependency_range: ">=1 <3 || ^4",
      },
      {
        record_id: "mcp:a",
        target_id: "tech:b",
        relation_candidate: "requires",
        status_candidate: "unknown",
        evidence_note: "npm registry dependencies of @scope/a-pkg@1.2.3: b-pkg ^2.0.0",
        source_url: "https://registry.npmjs.org/%40scope%2Fa-pkg",
        package_name: "@scope/a-pkg",
        dependency_name: "b-pkg",
        dependency_range: "^2.0.0",
      },
    ]);
  });

  it("skips ambiguous npm names (multiple owners) and counts them", () => {
    const src = extRecord("mcp:a", "a-pkg");
    const t1 = npmSpecRecord("tech:typescript", "typescript");
    const t2 = extRecord("tech:typescript-copy", "typescript");
    const { edges, stats } = edgesForExtRecord(
      src,
      registryDoc({ typescript: "^5.0.0" }),
      buildNpmIndex([src, t1, t2]),
    );
    expect(edges).toEqual([]);
    expect(stats.ambiguous_skipped).toBe(1);
    expect(stats.dependencies_seen).toBe(1);
  });

  it("excludes self and existing edges (any relation, incl. profile compatibility)", () => {
    const a = extRecord("mcp:a", "a-pkg", {
      relationships: [{ target_id: "tech:b", relation: "works_with" }],
      profile: { compatibility: [{ target_id: "tech:c", relation: "alternative_to" }] },
    });
    const records = [a, npmSpecRecord("tech:b", "b-pkg"), extRecord("tech:c", "c-pkg")];
    const { edges, stats } = edgesForExtRecord(
      a,
      registryDoc({ "a-pkg": "*", "b-pkg": "^1", "c-pkg": "^1" }),
      buildNpmIndex(records),
    );
    expect(edges).toEqual([]);
    expect(stats.self_skipped).toBe(1);
    expect(stats.existing_skipped).toBe(2);
  });

  it("mirrors sibling cap: dedupes duplicate targets, caps at MAX_EDGES_PER_RECORD name-sorted", () => {
    expect(MAX_EDGES_PER_RECORD).toBe(20);
    const a = extRecord("mcp:a", "a-pkg");
    const depNames = Array.from({ length: 25 }, (_, i) => `dep-${String(i).padStart(2, "0")}`);
    const targets = depNames.map((name, i) => extRecord(`tech:t${i}`, name));
    const dependencies: Record<string, string> = {};
    for (const name of [...depNames].reverse()) dependencies[name] = "^1";
    const { edges, stats } = edgesForExtRecord(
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
    const dup = edgesForExtRecord(
      a,
      registryDoc({ "dual-pkg": "^1", "dual-alias": "^2" }),
      buildNpmIndex([a, dual]),
    );
    expect(dup.edges).toHaveLength(1);
    expect(dup.edges[0]?.dependency_name).toBe("dual-alias");
    expect(dup.stats.duplicate_skipped).toBe(1);
  });

  it("zero-dependency latest version succeeds with no edges; missing external name throws", () => {
    const a = extRecord("mcp:a", "a-pkg");
    const index = buildNpmIndex([a]);
    const ok = edgesForExtRecord(a, registryDoc({}, "2.0.0"), index);
    expect(ok.edges).toEqual([]);
    expect(ok.stats.dependencies_seen).toBe(0);
    expect(ok.resolvedVersion).toBe("2.0.0");
    expect(() => edgesForExtRecord(makeRecord({ id: "tech:x" }), registryDoc({}), index)).toThrow(
      /missing external_ids\.npm_package/,
    );
    expect(() => edgesForExtRecord(a, { versions: {} }, index)).toThrow(/no stable version/);
  });

  it("collectExtEdges fetches sequentially by external name, continues past errors, sorts output", async () => {
    const a = extRecord("mcp:aaa", "@scope/aaa-pkg");
    const b = extRecord("tech:bbb", "bbb-pkg");
    const c = extRecord("tech:ccc", "ccc-pkg");
    const specOnly = npmSpecRecord("tech:spec", "spec-pkg");
    const popularity = new Map([["mcp:aaa", { collections: 2, playbooks: 0, evals: 0 }]]);
    const calls: string[] = [];
    const fetchFn: FetchFn = async (input) => {
      calls.push(input);
      if (input.endsWith("/bbb-pkg")) return { ok: false, status: 404, json: async () => ({}) };
      if (input.endsWith("/ccc-pkg")) throw new Error(`network\nblip ${"x".repeat(400)}`);
      return { ok: true, status: 200, json: async () => registryDoc({ "ccc-pkg": "^1" }) };
    };

    const { edges, errors, summary } = await collectExtEdges([c, b, a, specOnly], {
      fetchFn,
      limit: 20,
      observedAt: OBSERVED_AT,
      popularity,
    });

    // Spec-package record is never a source; scoped external name is encoded.
    expect(calls).toEqual([
      "https://registry.npmjs.org/%40scope%2Faaa-pkg",
      "https://registry.npmjs.org/bbb-pkg",
      "https://registry.npmjs.org/ccc-pkg",
    ]);
    expect(edges.map((e) => `${e.record_id}->${e.target_id}`)).toEqual(["mcp:aaa->tech:ccc"]);
    expect(errors.map((e) => e.record_id)).toEqual(["tech:bbb", "tech:ccc"]);
    expect(errors[0]).toEqual({
      record_id: "tech:bbb",
      package_name: "bbb-pkg",
      source_url: "https://registry.npmjs.org/bbb-pkg",
      reason: "HTTP 404",
    });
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
  });

  it("buildExtFile matches the sibling staging shape (no spec_dependency_drafts gate)", () => {
    const file = buildExtFile({
      observedAt: OBSERVED_AT,
      summary: {
        observed_at: OBSERVED_AT,
        limit: 300,
        selected: 300,
        succeeded: 300,
        failed: 0,
        records_with_edges: 0,
        edges_total: 0,
        dependencies_seen: 0,
        ambiguous_skipped: 0,
        unmatched_dependencies: 0,
        self_skipped: 0,
        existing_skipped: 0,
        duplicate_skipped: 0,
        capped_skipped: 0,
        top_hubs: [],
      },
      edges: [],
      errors: [],
      specDependenciesFieldExists: false,
    });
    expect(Object.keys(file)).toEqual([
      "_meta",
      "observed_at",
      "source",
      "generated_by",
      "summary",
      "edges",
      "errors",
    ]);
    expect(file.generated_by).toBe("scripts/draft-dependency-edges-ext.ts");
    expect(file._meta.spec_dependencies_field_exists).toBe(false);
    expect(file._meta.library_spec_schema).toBe("knowledge/schemas/kinds/library.schema.json");
  });

  it("parses --limit/--offset/--out/--as-of with default 300, clamps to 500, rejects bad values", () => {
    expect(DEFAULT_LIMIT).toBe(300);
    expect(DEFAULT_OUT_DIR).toBe("staging/dependency-edges-ext");
    expect(parseCliArgs([])).toEqual({
      limit: 300,
      offset: 0,
      outDir: "staging/dependency-edges-ext",
      asOf: null,
      help: false,
    });
    expect(
      parseCliArgs(["--limit", "7", "--out=staging/x", "--offset=5", "--as-of", "2026-12-13"]),
    ).toEqual({ limit: 7, offset: 5, outDir: "staging/x", asOf: "2026-12-13", help: false });
    expect(parseCliArgs(["--limit=9999"]).limit).toBe(500);
    expect(() => parseCliArgs(["--limit", "0"])).toThrow(/positive integer/);
    expect(() => parseCliArgs(["--limit"])).toThrow(/requires a value/);
    expect(() => parseCliArgs(["--offset", "-1"])).toThrow(/non-negative integer/);
    expect(() => parseCliArgs(["--offset", "1.5"])).toThrow(/non-negative integer/);
    expect(() => parseCliArgs(["--as-of", "2026-13-01"])).toThrow(/valid YYYY-MM-DD/);
    expect(() => parseCliArgs(["--as-of", "2026-02-30"])).toThrow(/valid YYYY-MM-DD/);
    expect(() => parseCliArgs(["--as-of", "13-12-2026"])).toThrow(/valid YYYY-MM-DD/);
    expect(() => parseCliArgs(["--as-of"])).toThrow(/requires a value/);
    expect(() => parseCliArgs(["--nope"])).toThrow(/unknown argument/);
  });
});
