import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { describe, expect, it } from "vitest";
import type { FetchFn } from "./draft-pypi-dependency-edges";
import {
  buildFile,
  buildPypiIndex,
  collectEdges,
  edgesForRecord,
  MAX_EDGES_PER_RECORD,
  normalizePyPackageName,
  parseCliArgs,
  parseRequirement,
  pypiIdentityNames,
  RELATION_CANDIDATE,
  resolvePypiRequirements,
  runExitDecision,
  STATUS_CANDIDATE,
  selectRecords,
  VALID_RELATIONS,
  VALID_STATUSES,
} from "./draft-pypi-dependency-edges";

const OBSERVED_AT = "2026-12-13";

function makeRecord(overrides: Record<string, unknown> = {}): CatalogRecord {
  return {
    id: "tech:example",
    name: "Example",
    kind: "library",
    spec: {},
    links: { documentation: null },
    license: { spdx: null, status: "unknown", evidence_ids: [] },
    versions: { scheme: "semver", latest_stable: null, tracked_majors: [] },
    relationships: [],
    profile: { compatibility: [] },
    ...overrides,
  } as unknown as CatalogRecord;
}

function pyRecord(id: string, packageName: string, overrides: Record<string, unknown> = {}) {
  return makeRecord({
    id,
    spec: { package_ecosystem: "PyPI", package_name: packageName },
    ...overrides,
  });
}

function pypiDoc(requiresDist: unknown, version = "1.2.3") {
  return { info: { name: "fixture", version, requires_dist: requiresDist } };
}

describe("draft-pypi-dependency-edges", () => {
  it("uses the verified schema relation/status", () => {
    expect(VALID_RELATIONS).toContain(RELATION_CANDIDATE);
    expect(RELATION_CANDIDATE).toBe("requires");
    expect(VALID_STATUSES).toContain(STATUS_CANDIDATE);
    expect(STATUS_CANDIDATE).toBe("unknown");
    expect(MAX_EDGES_PER_RECORD).toBe(25);
  });

  it("parseRequirement: bare names, extras, specifiers, markers, URL and legacy forms", () => {
    expect(parseRequirement("requests")).toEqual({
      name: "requests",
      normalized: "requests",
      range: null,
      marker: null,
      raw: "requests",
    });
    expect(parseRequirement("Django>=4.2,<5")).toMatchObject({
      name: "Django",
      normalized: "django",
      range: ">=4.2,<5",
      marker: null,
    });
    expect(parseRequirement("  uvicorn[standard]   >=0.20  ")).toMatchObject({
      name: "uvicorn",
      range: ">=0.20",
    });
    expect(parseRequirement("requests[socks,security]>=2.28")).toMatchObject({
      name: "requests",
      range: ">=2.28",
    });
    expect(parseRequirement('colorama; sys_platform == "win32"')).toMatchObject({
      name: "colorama",
      range: null,
      marker: 'sys_platform == "win32"',
    });
    expect(parseRequirement('importlib-metadata; python_version < "3.10"')).toMatchObject({
      name: "importlib-metadata",
      marker: 'python_version < "3.10"',
    });
    expect(parseRequirement("foo (~=1.4.2)")).toMatchObject({ name: "foo", range: "~=1.4.2" });
    expect(parseRequirement("pkg @ https://example.com/pkg-1.0.whl")).toMatchObject({
      name: "pkg",
      range: "@ https://example.com/pkg-1.0.whl",
    });
    expect(parseRequirement("a")).toMatchObject({ name: "a", normalized: "a" });
    expect(parseRequirement("Foo_Bar.Baz--Qux === 1.0 ; extra == 'x;y'")).toMatchObject({
      name: "Foo_Bar.Baz--Qux",
      normalized: "foo-bar-baz-qux",
      range: "=== 1.0",
      marker: "extra == 'x;y'",
    });
  });

  it("parseRequirement: invalid entries return null", () => {
    for (const bad of [
      "",
      "   ",
      "[extra] foo",
      "foo[",
      "foo[]",
      "foo[bar",
      "foo bar",
      "-foo",
      "foo-",
      ".foo",
      "foo $1",
      "foo (>=1",
      "foo !1",
      42,
      null,
      undefined,
      ["foo>=1"],
      { name: "foo" },
      `foo${"x".repeat(600)}`,
    ]) {
      expect(parseRequirement(bad), String(bad)).toBeNull();
    }
  });

  it("normalizePyPackageName: PEP 503 lowercase + separator runs", () => {
    expect(normalizePyPackageName("Django")).toBe("django");
    expect(normalizePyPackageName("Foo_Bar")).toBe("foo-bar");
    expect(normalizePyPackageName("foo.bar")).toBe("foo-bar");
    expect(normalizePyPackageName("Foo--Bar__Baz...Qux")).toBe("foo-bar-baz-qux");
    expect(normalizePyPackageName("  SOME_pkg  ")).toBe("some-pkg");
  });

  it("pypiIdentityNames + buildPypiIndex: spec (PyPI/pypi) and external, normalized, not other ecosystems", () => {
    const both = makeRecord({
      id: "tech:both",
      spec: { package_ecosystem: "PyPI", package_name: "Spec_Name" },
      external_ids: { pypi_package: "ext-name" },
    });
    expect(pypiIdentityNames(both)).toEqual(["Spec_Name", "ext-name"]);
    // Same normalized name via both fields dedupes to one identity.
    expect(
      pypiIdentityNames(
        makeRecord({
          id: "tech:dup",
          spec: { package_ecosystem: "pypi", package_name: "Foo_Bar" },
          external_ids: { pypi_package: "foo-bar" },
        }),
      ),
    ).toEqual(["Foo_Bar"]);

    const index = buildPypiIndex([
      both,
      pyRecord("tech:aaa", "AAA_Pkg"),
      makeRecord({
        id: "tech:npm",
        spec: { package_ecosystem: "npm", package_name: "npm-pkg" },
        external_ids: { npm_package: "npm-pkg" },
      }),
      makeRecord({ id: "tech:extonly", external_ids: { pypi_package: "ext-only" } }),
    ]);
    expect(index.get("spec-name")).toEqual(["tech:both"]);
    expect(index.get("ext-name")).toEqual(["tech:both"]);
    expect(index.get("aaa-pkg")).toEqual(["tech:aaa"]);
    expect(index.get("ext-only")).toEqual(["tech:extonly"]);
    expect(index.get("npm-pkg")).toBeUndefined();
  });

  it("selectRecords: PyPI identity only, popularity-primary, limit/offset", () => {
    const records = [
      pyRecord("tech:aaa", "aaa-pkg"),
      makeRecord({
        id: "tech:zzz",
        spec: { package_ecosystem: "pypi", package_name: "zzz-pkg" },
      }),
      makeRecord({ id: "tech:ext", external_ids: { pypi_package: "ext-pkg" } }),
      makeRecord({ id: "tech:npm", spec: { package_ecosystem: "npm", package_name: "npm-pkg" } }),
      makeRecord({ id: "tech:noname", spec: { package_ecosystem: "PyPI" } }),
    ];
    const popularity = new Map([["tech:zzz", { collections: 3, playbooks: 0, evals: 0 }]]);
    expect(selectRecords(records, 20, popularity).map((r) => r.id)).toEqual([
      "tech:zzz",
      "tech:aaa",
      "tech:ext",
    ]);
    expect(selectRecords(records, 1, popularity).map((r) => r.id)).toEqual(["tech:zzz"]);
    expect(selectRecords(records, 20, popularity, 1).map((r) => r.id)).toEqual([
      "tech:aaa",
      "tech:ext",
    ]);
    expect(selectRecords(records, 20).map((r) => r.id)).toEqual([
      "tech:aaa",
      "tech:ext",
      "tech:zzz",
    ]);
  });

  it("maps requires_dist to catalog records with exact evidence; bare deps omit dependency_range", () => {
    const a = pyRecord("tech:a", "a-pkg");
    const b = pyRecord("tech:b", "b-pkg");
    const c = makeRecord({ id: "tech:c", external_ids: { pypi_package: "C_Pkg" } });
    const { edges, stats } = edgesForRecord(
      a,
      pypiDoc(["B_Pkg>=2,<3", "c-pkg[data]", "not-in-catalog>=1"]),
      buildPypiIndex([a, b, c]),
    );
    expect(stats).toEqual({
      dependencies_seen: 3,
      ambiguous_skipped: 0,
      unmatched_dependencies: 1,
      invalid_skipped: 0,
      self_skipped: 0,
      existing_skipped: 0,
      duplicate_skipped: 0,
      capped_skipped: 0,
    });
    // requires_dist order preserved (b-pkg first, despite alpha order of names).
    expect(edges[0]).toEqual({
      record_id: "tech:a",
      target_id: "tech:b",
      relation_candidate: "requires",
      status_candidate: "unknown",
      evidence_note: "PyPI requires_dist of a-pkg@1.2.3: B_Pkg>=2,<3",
      source_url: "https://pypi.org/pypi/a-pkg/json",
      package_name: "a-pkg",
      dependency_name: "B_Pkg",
      dependency_range: ">=2,<3",
    });
    expect(edges[1]?.target_id).toBe("tech:c");
    expect(edges[1]?.dependency_name).toBe("c-pkg");
    expect("dependency_range" in (edges[1] ?? {})).toBe(false);
    expect(edges[1]?.evidence_note).toBe("PyPI requires_dist of a-pkg@1.2.3: c-pkg[data]");
  });

  it("marker-conditioned dependencies still draft as requires, raw string kept in evidence", () => {
    const a = pyRecord("tech:a", "a-pkg");
    const b = pyRecord("tech:b", "b-pkg");
    const { edges } = edgesForRecord(
      a,
      pypiDoc(['b-pkg; python_version < "3.12"']),
      buildPypiIndex([a, b]),
    );
    expect(edges).toHaveLength(1);
    expect(edges[0]?.relation_candidate).toBe("requires");
    expect(edges[0]?.status_candidate).toBe("unknown");
    expect(edges[0]?.evidence_note).toBe(
      'PyPI requires_dist of a-pkg@1.2.3: b-pkg; python_version < "3.12"',
    );
  });

  it("skips ambiguous normalized names (multiple owners) and counts them", () => {
    const a = pyRecord("tech:a", "a-pkg");
    const t1 = pyRecord("tech:foo-bar", "Foo_Bar");
    const t2 = makeRecord({ id: "tech:foo-bar-2", external_ids: { pypi_package: "foo-bar" } });
    const { edges, stats } = edgesForRecord(
      a,
      pypiDoc(["FOO.BAR>=1"]),
      buildPypiIndex([a, t1, t2]),
    );
    expect(edges).toEqual([]);
    expect(stats.ambiguous_skipped).toBe(1);
    expect(stats.dependencies_seen).toBe(1);
  });

  it("excludes self (normalized) and existing requires edges; other relations do not block", () => {
    const a = pyRecord("tech:a", "a-pkg", {
      relationships: [
        { target_id: "tech:b", relation: "requires" },
        { target_id: "tech:c", relation: "works_with" },
      ],
    });
    const records = [a, pyRecord("tech:b", "b-pkg"), pyRecord("tech:c", "c-pkg")];
    const { edges, stats } = edgesForRecord(
      a,
      pypiDoc(["A_Pkg>=1", "b-pkg>=1", "c-pkg>=1"]),
      buildPypiIndex(records),
    );
    expect(stats.self_skipped).toBe(1);
    expect(stats.existing_skipped).toBe(1);
    expect(edges.map((e) => e.target_id)).toEqual(["tech:c"]);
  });

  it("counts invalid and duplicate entries (same target via variant spellings/extras)", () => {
    const a = pyRecord("tech:a", "a-pkg");
    const b = pyRecord("tech:b", "b-pkg");
    const { edges, stats } = edgesForRecord(
      a,
      pypiDoc(["b-pkg>=1", "B_Pkg[data]>=2", "not a requirement!!", 42, "b-pkg; os_name == 'nt'"]),
      buildPypiIndex([a, b]),
    );
    expect(edges).toHaveLength(1);
    expect(stats.dependencies_seen).toBe(5);
    expect(stats.invalid_skipped).toBe(2);
    expect(stats.duplicate_skipped).toBe(2);
  });

  it("caps at 25 edges per record in requires_dist order", () => {
    const a = pyRecord("tech:a", "a-pkg");
    const depNames = Array.from({ length: 30 }, (_, i) => `dep-${String(i).padStart(2, "0")}`);
    const targets = depNames.map((name, i) => pyRecord(`tech:t${i}`, name));
    const { edges, stats } = edgesForRecord(
      a,
      pypiDoc([...depNames].reverse()),
      buildPypiIndex([a, ...targets]),
    );
    expect(edges).toHaveLength(MAX_EDGES_PER_RECORD);
    expect(stats.capped_skipped).toBe(5);
    // First 25 in requires_dist (reversed-input) order, not name order.
    expect(edges.map((e) => e.dependency_name)).toEqual([...depNames].reverse().slice(0, 25));
  });

  it("null requires_dist is a valid zero-dependency package; malformed docs throw per-record", () => {
    const a = pyRecord("tech:a", "a-pkg");
    const index = buildPypiIndex([a]);
    const ok = edgesForRecord(a, pypiDoc(null), index);
    expect(ok.edges).toEqual([]);
    expect(ok.stats.dependencies_seen).toBe(0);
    expect(resolvePypiRequirements(pypiDoc(undefined))).toEqual({
      version: "1.2.3",
      rawEntries: [],
    });
    expect(() => edgesForRecord(a, { info: { requires_dist: [] } }, index)).toThrow(
      /info\.version/,
    );
    expect(() => edgesForRecord(a, pypiDoc("b-pkg>=1"), index)).toThrow(/not an array/);
    expect(() => edgesForRecord(a, "junk", index)).toThrow(/no info/);
    expect(() => edgesForRecord(makeRecord({ id: "tech:x" }), pypiDoc([]), index)).toThrow(
      /missing PyPI identity/,
    );
  });

  it("collectEdges fetches sequentially in popularity order, continues past errors, sorts output", async () => {
    const a = pyRecord("tech:aaa", "aaa-pkg");
    const b = pyRecord("tech:bbb", "bbb-pkg");
    const c = pyRecord("tech:ccc", "ccc-pkg");
    const popularity = new Map([["tech:aaa", { collections: 2, playbooks: 0, evals: 0 }]]);
    const calls: string[] = [];
    const signals: unknown[] = [];
    const fetchFn: FetchFn = async (input, init) => {
      calls.push(input);
      signals.push(init?.signal);
      if (input.endsWith("/bbb-pkg/json"))
        return { ok: false, status: 404, json: async () => ({}) };
      if (input.endsWith("/ccc-pkg/json")) throw new Error(`network\nblip ${"x".repeat(400)}`);
      return { ok: true, status: 200, json: async () => pypiDoc(["ccc-pkg>=1", "bbb-pkg"]) };
    };

    const { edges, errors, summary } = await collectEdges([c, b, a], {
      fetchFn,
      limit: 20,
      observedAt: OBSERVED_AT,
      popularity,
    });

    expect(calls).toEqual([
      "https://pypi.org/pypi/aaa-pkg/json",
      "https://pypi.org/pypi/bbb-pkg/json",
      "https://pypi.org/pypi/ccc-pkg/json",
    ]);
    expect(signals.every((s) => s instanceof AbortSignal)).toBe(true);
    // Grouped by record_id; requires_dist order kept within the record.
    expect(edges.map((e) => `${e.record_id}->${e.target_id}`)).toEqual([
      "tech:aaa->tech:ccc",
      "tech:aaa->tech:bbb",
    ]);
    expect(errors.map((e) => e.record_id)).toEqual(["tech:bbb", "tech:ccc"]);
    expect(errors[0]).toEqual({
      record_id: "tech:bbb",
      package_name: "bbb-pkg",
      source_url: "https://pypi.org/pypi/bbb-pkg/json",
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
      edges_total: 2,
      dependencies_seen: 2,
      top_hubs: [
        { target_id: "tech:bbb", edges: 1 },
        { target_id: "tech:ccc", edges: 1 },
      ],
    });
    expect(runExitDecision(summary)).toMatchObject({ exitCode: 0, partial: true });
  });

  it("buildFile mirrors the npm lane flat edges shape and documents cap/marker rules", async () => {
    const a = pyRecord("tech:a", "a-pkg");
    const b = pyRecord("tech:b", "b-pkg");
    const fetchFn: FetchFn = async () => ({
      ok: true,
      status: 200,
      json: async () => pypiDoc(["b-pkg>=1"]),
    });
    const { edges, errors, summary } = await collectEdges([a, b], {
      fetchFn,
      limit: 20,
      observedAt: OBSERVED_AT,
    });
    const file = buildFile({ observedAt: OBSERVED_AT, summary, edges, errors });
    expect(Object.keys(file)).toEqual([
      "_meta",
      "observed_at",
      "source",
      "generated_by",
      "summary",
      "edges",
      "errors",
    ]);
    expect(file.generated_by).toBe("scripts/draft-pypi-dependency-edges.ts");
    expect(file.edges[0]).toMatchObject({
      record_id: "tech:a",
      target_id: "tech:b",
      relation_candidate: "requires",
      status_candidate: "unknown",
      dependency_range: ">=1",
    });
    expect(file._meta.notes.join(" ")).toContain("25");
    expect(file._meta.notes.join(" ")).toContain("environment marker");
  });

  it("parses CLI: default limit 300, clamps to 500, offset/as-of/out, rejects bad values", () => {
    const defaults = parseCliArgs([]);
    expect(defaults.limit).toBe(300);
    expect(defaults.offset).toBe(0);
    expect(defaults.outDir).toBe("staging/pypi-dependency-edges");
    expect(defaults.asOf).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(defaults.help).toBe(false);
    expect(
      parseCliArgs(["--limit", "7", "--out=staging/x", "--offset", "500", "--as-of", "2026-12-13"]),
    ).toEqual({
      limit: 7,
      offset: 500,
      outDir: "staging/x",
      asOf: "2026-12-13",
      help: false,
    });
    expect(parseCliArgs(["--limit=9999"]).limit).toBe(500);
    expect(() => parseCliArgs(["--limit", "0"])).toThrow(/positive integer/);
    expect(() => parseCliArgs(["--limit", "1.5"])).toThrow(/positive integer/);
    expect(() => parseCliArgs(["--offset", "-1"])).toThrow(/non-negative integer/);
    expect(() => parseCliArgs(["--as-of", "2026-02-30"])).toThrow(/real YYYY-MM-DD/);
    expect(() => parseCliArgs(["--limit"])).toThrow(/requires a value/);
    expect(() => parseCliArgs(["--nope"])).toThrow(/unknown argument/);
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
