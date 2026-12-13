import { afterEach, describe, expect, it, vi } from "vitest";
import {
  buildDraftFile,
  buildNpmIndex,
  type CollectionInput,
  candidatesForRecord,
  dependencyNames,
  EVIDENCE_NOTE,
  type EvalRowInput,
  parseArgs,
  type RelationshipRecordInput,
  VALID_RELATION_STATUSES,
  VALID_RELATIONS,
} from "./draft-relationships";

function record(
  id: string,
  overrides: Partial<RelationshipRecordInput> = {},
): RelationshipRecordInput {
  return { id, relationships: [], ...overrides };
}

const npmRecord = (id: string, packageName: string, dependencies?: unknown) =>
  record(id, {
    external_ids: { npm_package: packageName },
    spec: {
      package_ecosystem: "npm",
      package_name: packageName,
      ...(dependencies === undefined ? {} : { dependencies }),
    },
  });

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("parseArgs", () => {
  it("defaults to limit 100 and staging/relationship-drafts/<as-of>.json", () => {
    expect(parseArgs([], "2026-12-13")).toEqual({
      limit: 100,
      outPath: "staging/relationship-drafts/2026-12-13.json",
      asOf: "2026-12-13",
      help: false,
    });
    expect(parseArgs(["--as-of", "2027-01-02"], "2026-12-13").outPath).toBe(
      "staging/relationship-drafts/2027-01-02.json",
    );
  });

  it("parses spaced and = forms", () => {
    expect(
      parseArgs(["--limit=7", "--out", "staging/x/y.json", "--as-of=2026-01-01"], "2026-12-13"),
    ).toEqual({ limit: 7, outPath: "staging/x/y.json", asOf: "2026-01-01", help: false });
  });

  it("rejects unknown flags, bad limits, bad dates, missing values", () => {
    expect(() => parseArgs(["--bogus"])).toThrow(/unknown argument/);
    expect(() => parseArgs(["--limit", "-1"])).toThrow(/non-negative/);
    expect(() => parseArgs(["--limit", "nope"])).toThrow(/non-negative integer \(got nope\)/);
    expect(() => parseArgs(["--limit"])).toThrow(/requires a value/);
    expect(() => parseArgs(["--as-of", "2026-02-30"])).toThrow(/--as-of must be/);
  });
});

describe("dependencyNames / buildNpmIndex", () => {
  it("reads list, object-list, and name->range forms; strips versions", () => {
    expect(
      dependencyNames(
        npmRecord("tech:a", "a-pkg", ["zod@^4.0.0", "@scope/pkg@1.2.3", " react ", "zod"]),
      ),
    ).toEqual(["@scope/pkg", "react", "zod"]);
    expect(
      dependencyNames(npmRecord("tech:b", "b-pkg", [{ name: "zod" }, { package_name: "react" }])),
    ).toEqual(["react", "zod"]);
    expect(dependencyNames(npmRecord("tech:c", "c-pkg", { zod: "^4.0.0", react: "*" }))).toEqual([
      "react",
      "zod",
    ]);
    expect(dependencyNames(record("tech:d"))).toEqual([]);
  });

  it("indexes external npm names and npm spec names, not other ecosystems", () => {
    const index = buildNpmIndex([
      npmRecord("tech:a", "a-pkg"),
      record("tech:py", {
        external_ids: { npm_package: "ext-pkg" },
        spec: { package_ecosystem: "PyPI", package_name: "py-pkg" },
      }),
      record("tech:ext", { external_ids: { npm_package: "ext-pkg" } }),
    ]);
    expect(index.get("a-pkg")).toEqual(["tech:a"]);
    expect(index.get("py-pkg")).toBeUndefined();
    expect(index.get("ext-pkg")).toEqual(["tech:ext", "tech:py"]);
  });
});

describe("candidatesForRecord sources", () => {
  it("collection co-membership -> works_with candidate with valid status", () => {
    const a = record("tech:a");
    const collections: CollectionInput[] = [
      {
        slug: "stack-x",
        members: [
          { id: "tech:a", role: "store" },
          { id: "tech:b", role: "queue" },
          { id: "tech:c", role: "cache" },
          { id: "tech:missing", role: "ghost" },
        ],
      },
    ];
    const candidates = candidatesForRecord(a, {
      records: [a, record("tech:b"), record("tech:c")],
      collections,
      evalRows: [],
    });
    expect(candidates.map((c) => c.target_id)).toEqual(["tech:b", "tech:c"]);
    expect(candidates[0]).toMatchObject({
      record_id: "tech:a",
      relation_candidate: "works_with",
      source: "collection:stack-x",
      evidence_note: EVIDENCE_NOTE,
      status_candidate: "unknown",
      needs_review: true,
    });
    expect(candidates[0]?.detail).toContain('co-members of collection "stack-x"');
    expect(candidates[0]?.detail).toContain('tech:a="store"');
  });

  it("npm spec dependencies -> depends_on candidates, self/missing excluded", () => {
    const a = npmRecord("tech:a", "a-pkg", ["b-pkg", "@scope/c@^1.0.0", "a-pkg", "nope-pkg"]);
    const b = npmRecord("tech:b", "b-pkg");
    const c = record("tech:c", { external_ids: { npm_package: "@scope/c" } });
    const candidates = candidatesForRecord(a, {
      records: [a, b, c],
      collections: [],
      evalRows: [],
    });
    expect(candidates.map((c) => `${c.target_id}:${c.source}:${c.relation_candidate}`)).toEqual([
      "tech:b:npm-dependency:depends_on",
      "tech:c:npm-dependency:depends_on",
    ]);
    expect(candidates[0]?.detail).toContain('"b-pkg"');
    expect(candidates[0]?.detail).toContain("not a schema Relation");
  });

  it("eval co-occurrence -> works_with candidates from the same row", () => {
    const a = record("tech:a");
    const evalRows: EvalRowInput[] = [
      { id: "q-001", expected_ids: ["tech:a", "tech:b", "tech:b", "tech:ghost"] },
      { id: "q-002", expected_ids: ["tech:a"] },
    ];
    const candidates = candidatesForRecord(a, {
      records: [a, record("tech:b")],
      collections: [],
      evalRows,
    });
    expect(candidates).toHaveLength(1);
    expect(candidates[0]).toMatchObject({
      target_id: "tech:b",
      relation_candidate: "works_with",
      source: "eval-cooccurrence",
    });
    expect(candidates[0]?.detail).toContain("q-001");
  });

  it("candidate fields stay within schema enums or are explicitly labelled", () => {
    const a = npmRecord("tech:a", "a-pkg", ["b-pkg"]);
    const collections: CollectionInput[] = [
      {
        slug: "s",
        members: [
          { id: "tech:a", role: "" },
          { id: "tech:c", role: "" },
        ],
      },
    ];
    const candidates = candidatesForRecord(a, {
      records: [a, npmRecord("tech:b", "b-pkg"), record("tech:c")],
      collections,
      evalRows: [{ id: "q-1", expected_ids: ["tech:a", "tech:d"] }],
    });
    for (const candidate of candidates) {
      expect(VALID_RELATION_STATUSES).toContain(candidate.status_candidate);
      expect(candidate.status_candidate).not.toBe("unverified");
      expect(candidate.needs_review).toBe(true);
      expect(candidate.evidence_note).toBe("candidate — needs human verification");
      if (candidate.relation_candidate !== "depends_on")
        expect(VALID_RELATIONS).toContain(candidate.relation_candidate);
    }
  });
});

describe("dedupe, exclusions, rank, cap", () => {
  it("dedupes by target keeping strongest source: npm > collection > eval", () => {
    const a = npmRecord("tech:a", "a-pkg", ["b-pkg"]);
    const records = [a, npmRecord("tech:b", "b-pkg"), record("tech:c"), record("tech:d")];
    const collections: CollectionInput[] = [
      {
        slug: "s",
        members: [
          { id: "tech:a", role: "" },
          { id: "tech:b", role: "" },
          { id: "tech:c", role: "" },
        ],
      },
    ];
    const evalRows: EvalRowInput[] = [
      { id: "q-1", expected_ids: ["tech:a", "tech:b", "tech:c", "tech:d"] },
    ];
    const candidates = candidatesForRecord(a, { records, collections, evalRows });
    expect(candidates.map((c) => `${c.target_id}:${c.source}`)).toEqual([
      "tech:b:npm-dependency",
      "tech:c:collection:s",
      "tech:d:eval-cooccurrence",
    ]);
  });

  it("excludes self and existing edges (relationships and profile compatibility)", () => {
    const a = record("tech:a", {
      relationships: [{ target_id: "tech:b" }],
      profile: { compatibility: [{ target_id: "tech:c" }] },
    });
    const collections: CollectionInput[] = [
      {
        slug: "s",
        members: [
          { id: "tech:a", role: "" },
          { id: "tech:a", role: "" },
          { id: "tech:b", role: "" },
          { id: "tech:c", role: "" },
          { id: "tech:d", role: "" },
        ],
      },
    ];
    const candidates = candidatesForRecord(a, {
      records: [a, record("tech:b"), record("tech:c"), record("tech:d")],
      collections,
      evalRows: [],
    });
    expect(candidates.map((c) => c.target_id)).toEqual(["tech:d"]);
  });

  it("caps at 5 per record, npm first then deterministic target order", () => {
    const members = ["tech:a", "tech:b", "tech:c", "tech:d", "tech:e", "tech:f", "tech:g"].map(
      (id) => ({ id, role: "" }),
    );
    const a = npmRecord("tech:a", "a-pkg", ["g-pkg"]);
    const records = [
      a,
      ...["b", "c", "d", "e", "f"].map((x) => record(`tech:${x}`)),
      npmRecord("tech:g", "g-pkg"),
    ];
    const candidates = candidatesForRecord(a, {
      records,
      collections: [{ slug: "s", members }],
      evalRows: [],
    });
    expect(candidates.map((c) => c.target_id)).toEqual([
      "tech:g",
      "tech:b",
      "tech:c",
      "tech:d",
      "tech:e",
    ]);
  });
});

describe("buildDraftFile", () => {
  const fixture = () => {
    const a = npmRecord("tech:a", "a-pkg", ["b-pkg"]);
    const b = npmRecord("tech:b", "b-pkg");
    const c = record("tech:c", { relationships: [{ target_id: "tech:a" }] });
    const d = record("tech:d");
    const collections: CollectionInput[] = [
      {
        slug: "stack",
        members: [
          { id: "tech:a", role: "r1" },
          { id: "tech:b", role: "r2" },
          { id: "tech:d", role: "r3" },
        ],
      },
    ];
    const evalRows: EvalRowInput[] = [
      { id: "q-1", expected_ids: ["tech:d", "tech:b"] },
      { id: "q-2", expected_ids: ["tech:d"] },
    ];
    return { records: [a, b, c, d], collections, evalRows };
  };

  it("only drafts for zero-relationship records, prioritized by counts then id", () => {
    const { records, collections, evalRows } = fixture();
    const draft = buildDraftFile({
      records,
      collections,
      evalRows,
      limit: 100,
      asOf: "2026-12-13",
    });
    expect(draft.summary).toMatchObject({
      catalog_records: 4,
      zero_relationship_records: 3,
      selected_records: 3,
      records_with_candidates: 3,
      candidates_total: 6,
    });
    expect(draft.summary.by_source).toEqual({
      "npm-dependency": 1,
      collection: 5,
      "eval-cooccurrence": 0,
    });
    expect(draft.candidates.every((cand) => cand.record_id !== "tech:c")).toBe(true);
    // All of a/b/d share one collection (count 1); evals break the tie:
    // d=2, b=1, a=0 -> d first, then b, then a.
    expect([...new Set(draft.candidates.map((cand) => cand.record_id))]).toEqual([
      "tech:d",
      "tech:b",
      "tech:a",
    ]);
  });

  it("respects --limit on selected records", () => {
    const { records, collections, evalRows } = fixture();
    const draft = buildDraftFile({ records, collections, evalRows, limit: 1, asOf: "2026-12-13" });
    expect(draft.summary.selected_records).toBe(1);
    expect(new Set(draft.candidates.map((c) => c.record_id))).toEqual(new Set(["tech:d"]));
  });

  it("is deterministic and input-order independent", () => {
    const first = fixture();
    const baseline = buildDraftFile({ ...first, limit: 100, asOf: "2026-12-13" });
    const shuffled = {
      records: [...first.records].reverse(),
      collections: first.collections.map((col) => ({
        ...col,
        members: [...(col.members ?? [])].reverse(),
      })),
      evalRows: [...first.evalRows].reverse(),
    };
    expect(buildDraftFile({ ...shuffled, limit: 100, asOf: "2026-12-13" })).toEqual(baseline);
    expect(buildDraftFile({ ...first, limit: 100, asOf: "2026-12-13" })).toEqual(baseline);
  });

  it("performs no network access", () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => {
        throw new Error("network forbidden");
      }),
    );
    const { records, collections, evalRows } = fixture();
    const draft = buildDraftFile({
      records,
      collections,
      evalRows,
      limit: 100,
      asOf: "2026-12-13",
    });
    expect(draft.summary.candidates_total).toBeGreaterThan(0);
    expect(fetch).not.toHaveBeenCalled();
  });
});
