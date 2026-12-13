import { describe, expect, it } from "vitest";
import type { FetchInit, FetchLike, OsvQuery } from "./build-osv-snapshot";
import {
  BATCH_SIZE,
  buildPayload,
  buildSnapshot,
  LIMITATIONS,
  maxSeverityOf,
  normalizeEcosystem,
  packageKey,
  parseArgs,
  queryBatch,
  selectCandidates,
  summarize,
} from "./build-osv-snapshot";

const NOW = "2026-12-13T00:00:00.000Z";
const now = () => NOW;

type Call = { url: string; init?: FetchInit; queries: OsvQuery[] };

function mockFetch(
  handler: (queries: OsvQuery[], callIndex: number) => unknown,
  opts: { failCalls?: Set<number> } = {},
): { fetchFn: FetchLike; calls: Call[] } {
  const calls: Call[] = [];
  const fetchFn: FetchLike = async (url, init) => {
    const queries = (JSON.parse(init?.body ?? "{}") as { queries: OsvQuery[] }).queries ?? [];
    const callIndex = calls.length;
    calls.push({ url, init, queries });
    if (opts.failCalls?.has(callIndex)) return { ok: false, status: 503, json: async () => ({}) };
    return { ok: true, status: 200, json: async () => handler(queries, callIndex) };
  };
  return { fetchFn, calls };
}

const rec = (id: string, spec: Record<string, unknown>) => ({ id, spec });
const sel = (record_id: string, ecosystem: "npm" | "PyPI", package_name: string) => ({
  record_id,
  ecosystem,
  package_name,
  collection_count: 0,
});

describe("parseArgs", () => {
  it("defaults to limit 50, staging/osv-snapshot, injected as-of", () => {
    expect(parseArgs([], "2026-12-13")).toEqual({
      limit: 50,
      outDir: "staging/osv-snapshot",
      asOf: "2026-12-13",
    });
  });

  it("parses spaced and = forms and clamps limit at 1000", () => {
    expect(parseArgs(["--limit=3", "--out", "staging/x", "--as-of", "2026-01-01"])).toEqual({
      limit: 3,
      outDir: "staging/x",
      asOf: "2026-01-01",
    });
    expect(parseArgs(["--limit", "9999"]).limit).toBe(1000);
  });

  it("rejects unknown flags and bad limits", () => {
    expect(() => parseArgs(["--bogus"])).toThrow(/unknown argument/);
    expect(() => parseArgs(["--limit", "-1"])).toThrow(/non-negative/);
    expect(() => parseArgs(["--limit"])).toThrow(/requires a value/);
  });
});

describe("normalizeEcosystem / packageKey", () => {
  it("normalizes npm and any PyPI casing, rejects others", () => {
    expect(normalizeEcosystem("npm")).toBe("npm");
    expect(normalizeEcosystem("PyPI")).toBe("PyPI");
    expect(normalizeEcosystem(" pypi ")).toBe("PyPI");
    expect(normalizeEcosystem("Maven Central")).toBeNull();
    expect(normalizeEcosystem(undefined)).toBeNull();
  });

  it("compares PyPI lowercased and npm exactly", () => {
    expect(packageKey("PyPI", "Authlib")).toBe(packageKey("PyPI", "authlib"));
    expect(packageKey("npm", "Foo")).not.toBe(packageKey("npm", "foo"));
  });
});

describe("selectCandidates", () => {
  it("keeps npm/pypi with package names, collection count desc then id", () => {
    const records = [
      rec("lib:z-id", { package_ecosystem: "npm", package_name: "z" }),
      rec("lib:a-coll", { package_ecosystem: "pypi", package_name: "a" }),
      rec("lib:b-coll", { package_ecosystem: "PyPI", package_name: "B" }),
      rec("lib:maven", { package_ecosystem: "Maven Central", package_name: "m" }),
      rec("lib:noname", { package_ecosystem: "npm", package_name: "  " }),
      rec("lib:missing", { package_ecosystem: "npm" }),
    ];
    const selected = selectCandidates(
      records,
      new Map([
        ["lib:a-coll", 1],
        ["lib:b-coll", 3],
      ]),
      10,
    );
    expect(selected.map((s) => s.record_id)).toEqual(["lib:b-coll", "lib:a-coll", "lib:z-id"]);
    expect(selected.map((s) => s.ecosystem)).toEqual(["PyPI", "PyPI", "npm"]);
  });

  it("respects the limit", () => {
    const records = [
      rec("lib:b", { package_ecosystem: "npm", package_name: "b" }),
      rec("lib:a", { package_ecosystem: "npm", package_name: "a" }),
    ];
    expect(selectCandidates(records, new Map(), 1).map((s) => s.record_id)).toEqual(["lib:a"]);
  });
});

describe("maxSeverityOf", () => {
  it("scores CVSS v3 vectors, numeric strings, and numeric cvss_score", () => {
    expect(
      maxSeverityOf({
        severity: [{ type: "CVSS_V3", score: "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H" }],
      }),
    ).toBe(10);
    expect(maxSeverityOf({ severity: [{ type: "CVSS_V3", score: "9.8" }] })).toBe(9.8);
    expect(maxSeverityOf({ cvss_score: 7.4 })).toBe(7.4);
    expect(
      maxSeverityOf({ severity: [{ score: "CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H" }] }),
    ).toBeNull();
  });

  it("returns null for slim querybatch entries without severity", () => {
    expect(maxSeverityOf({ id: "GHSA-x", modified: "2026-01-01T00:00:00Z" })).toBeNull();
    expect(maxSeverityOf(null)).toBeNull();
  });
});

describe("queryBatch", () => {
  it("POSTs {queries:[{package:{name,ecosystem}}]} with an abort signal", async () => {
    const { fetchFn, calls } = mockFetch(() => ({ results: [{ vulns: [] }] }));
    const queries: OsvQuery[] = [{ package: { name: "acorn", ecosystem: "npm" } }];
    await expect(queryBatch(queries, fetchFn)).resolves.toEqual([{ vulns: [] }]);
    expect(calls).toHaveLength(1);
    expect(calls[0]?.url).toBe("https://api.osv.dev/v1/querybatch");
    expect(calls[0]?.init?.method).toBe("POST");
    expect(JSON.parse(calls[0]?.init?.body ?? "")).toEqual({ queries });
    expect(calls[0]?.init?.signal).toBeInstanceOf(AbortSignal);
  });

  it("throws on HTTP errors and malformed bodies", async () => {
    const http: FetchLike = async () => ({ ok: false, status: 500, json: async () => ({}) });
    await expect(queryBatch([], http)).rejects.toThrow(/HTTP 500/);
    const bad: FetchLike = async () => ({ ok: true, status: 200, json: async () => ({ nope: 1 }) });
    await expect(queryBatch([], bad)).rejects.toThrow(/missing results/);
  });
});

describe("buildSnapshot", () => {
  it("maps empty results to zero vulns", async () => {
    const { fetchFn } = mockFetch(() => ({ results: [{}, {}] }));
    const { entries, summary } = await buildSnapshot(
      [sel("lib:a", "npm", "a"), sel("lib:b", "PyPI", "b")],
      fetchFn,
      { now },
    );
    expect(entries).toEqual([
      {
        record_id: "lib:a",
        ecosystem: "npm",
        package_name: "a",
        vuln_ids: [],
        vuln_count: 0,
        max_severity: "unknown",
        query_time: NOW,
      },
      {
        record_id: "lib:b",
        ecosystem: "PyPI",
        package_name: "b",
        vuln_ids: [],
        vuln_count: 0,
        max_severity: "unknown",
        query_time: NOW,
      },
    ]);
    expect(summary.records_with_at_least_one_vuln).toBe(0);
    expect(summary.records_failed).toBe(0);
  });

  it("collects unique sorted vuln ids; severity only when present", async () => {
    const { fetchFn } = mockFetch(() => ({
      results: [
        {
          vulns: [
            { id: "GHSA-b" },
            { id: "GHSA-a", severity: [{ type: "CVSS_V3", score: "9.8" }] },
            { id: "GHSA-a" },
          ],
        },
        { vulns: [{ id: "PYSEC-1" }] },
      ],
    }));
    const { entries, summary } = await buildSnapshot(
      [sel("lib:a", "npm", "a"), sel("lib:b", "PyPI", "b")],
      fetchFn,
      { now },
    );
    expect(entries[0]).toMatchObject({
      vuln_ids: ["GHSA-a", "GHSA-b"],
      vuln_count: 2,
      max_severity: 9.8,
    });
    expect(entries[1]).toMatchObject({ vuln_ids: ["PYSEC-1"], max_severity: "unknown" });
    expect(summary.records_with_at_least_one_vuln).toBe(2);
    expect(summary.records_with_max_severity_gte_9).toBe(1);
  });

  it("batches unique queries at 25, sequentially", async () => {
    const selected = Array.from({ length: BATCH_SIZE + 1 }, (_, i) =>
      sel(`lib:p${String(i).padStart(3, "0")}`, "npm", `p${i}`),
    );
    const { fetchFn, calls } = mockFetch((queries) => ({
      results: queries.map(() => ({ vulns: [] })),
    }));
    const { entries, summary } = await buildSnapshot(selected, fetchFn, { now });
    expect(calls.map((c) => c.queries)).toEqual([
      selected.slice(0, BATCH_SIZE).map((s) => ({
        package: { name: s.package_name, ecosystem: "npm" },
      })),
      [{ package: { name: "p25", ecosystem: "npm" } }],
    ]);
    expect(entries).toHaveLength(BATCH_SIZE + 1);
    expect(summary.records_selected).toBe(BATCH_SIZE + 1);
    expect(summary.unique_queries).toBe(BATCH_SIZE + 1);
  });

  it("dedupes PyPI queries lowercased and fans results out to every record", async () => {
    const { fetchFn, calls } = mockFetch(() => ({ results: [{ vulns: [{ id: "GHSA-1" }] }] }));
    const { entries, summary } = await buildSnapshot(
      [sel("lib:authlib", "PyPI", "Authlib"), sel("lib:authlib2", "PyPI", "authlib")],
      fetchFn,
      { now },
    );
    expect(calls).toHaveLength(1);
    expect(calls[0]?.queries).toEqual([{ package: { name: "Authlib", ecosystem: "PyPI" } }]);
    expect(entries.map((e) => e.vuln_ids)).toEqual([["GHSA-1"], ["GHSA-1"]]);
    expect(summary.unique_queries).toBe(1);
    expect(summary.records_with_at_least_one_vuln).toBe(2);
  });

  it("continues after a failed batch and marks only its records as errors", async () => {
    const selected = Array.from({ length: BATCH_SIZE + 1 }, (_, i) =>
      sel(`lib:p${String(i).padStart(3, "0")}`, "npm", `p${i}`),
    );
    const { fetchFn, calls } = mockFetch(
      (queries) => ({ results: queries.map(() => ({ vulns: [{ id: "GHSA-ok" }] })) }),
      { failCalls: new Set([0]) },
    );
    const { entries, summary } = await buildSnapshot(selected, fetchFn, { now });
    expect(calls).toHaveLength(2);
    const failed = entries.filter((e) => e.error);
    expect(failed).toHaveLength(BATCH_SIZE);
    expect(failed[0]).toMatchObject({ vuln_count: null, max_severity: "unknown" });
    expect(failed[0]?.error).toMatch(/HTTP 503/);
    expect(entries.at(-1)).toMatchObject({ record_id: "lib:p025", vuln_count: 1 });
    expect(summary.records_failed).toBe(BATCH_SIZE);
    expect(summary.records_queried).toBe(1);
    expect(summary.records_with_at_least_one_vuln).toBe(1);
  });

  it("flags a missing result slot as an error without failing its batch mates", async () => {
    const { fetchFn } = mockFetch(() => ({ results: [{ vulns: [] }] }));
    const { entries, summary } = await buildSnapshot(
      [sel("lib:a", "npm", "a"), sel("lib:b", "npm", "b")],
      fetchFn,
      { now },
    );
    expect(entries[0]).toMatchObject({ record_id: "lib:a", vuln_count: 0 });
    expect(entries[1]).toMatchObject({ record_id: "lib:b", vuln_count: null });
    expect(entries[1]?.error).toMatch(/missing OSV result/);
    expect(summary.records_failed).toBe(1);
  });
});

describe("summarize / buildPayload", () => {
  it("states the not-per-version and not-bundled limitations honestly", () => {
    const entries = [
      {
        record_id: "lib:a",
        ecosystem: "npm" as const,
        package_name: "a",
        vuln_ids: ["X"],
        vuln_count: 1,
        max_severity: 9.1 as const,
        query_time: NOW,
      },
    ];
    const payload = buildPayload({
      asOf: "2026-12-13",
      entries,
      summary: summarize(entries, 1),
      now,
    });
    expect(payload["summary"]).toMatchObject({ records_with_max_severity_gte_9: 1 });
    expect(payload["records"]).toEqual(entries);
    const meta = payload["_meta"] as Record<string, unknown>;
    expect(meta["label"]).toMatch(/not a per-version verdict/);
    expect(LIMITATIONS.join(" ")).toMatch(/without version/);
    expect(LIMITATIONS.join(" ")).toMatch(/NOT in this prototype/);
    expect(LIMITATIONS.join(" ")).toMatch(/not wired into the catalog SQLite/);
  });
});
