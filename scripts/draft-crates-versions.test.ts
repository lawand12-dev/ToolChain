import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { describe, expect, it } from "vitest";
import {
  buildDraft,
  collectDrafts,
  cratesPackageName,
  cratesVersionsUrl,
  deriveTrackedMajors,
  parseCliArgs,
  selectRecords,
  stableNumericVersion,
  USER_AGENT,
} from "./draft-crates-versions";

const OBSERVED_AT = "2026-12-13";

function makeRecord(overrides: Record<string, unknown> = {}): CatalogRecord {
  return {
    id: "tech:example",
    name: "Example",
    spec: { package_ecosystem: "crates.io", package_name: "example" },
    license: { spdx: null, status: "unknown", evidence_ids: [] },
    links: { documentation: null },
    versions: { scheme: "semver", latest_stable: null, tracked_majors: [] },
    ...overrides,
  } as unknown as CatalogRecord;
}

const versionsDoc = {
  versions: [
    { num: "1.2.0", created_at: "2021-02-01T00:00:00Z", yanked: false },
    { num: "0.1.0", created_at: "2019-01-02T03:04:05Z", yanked: false },
    { num: "1.3.0-alpha.1", created_at: "2019-01-01T00:00:00Z", yanked: false },
    { num: "0.2.0", created_at: "2019-06-01T00:00:00Z", yanked: false },
    { num: "1.0.0", created_at: "2020-06-01T00:00:00Z", yanked: false },
    { num: "2.0.0-beta.1", created_at: "2021-01-01T00:00:00Z", yanked: false },
    { num: "1", created_at: "2018-01-01T00:00:00Z", yanked: false },
    { num: "weird", created_at: "2018-06-01T00:00:00Z", yanked: false },
  ],
};

const crateDoc = { crate: { max_stable_version: "1.2.0" } };

describe("draft-crates-versions", () => {
  it("accepts only numeric-dotted stable versions", () => {
    expect(stableNumericVersion("1.0.230")).toBe("1.0.230");
    expect(stableNumericVersion("0.8")).toBe("0.8");
    expect(stableNumericVersion("1")).toBeNull();
    expect(stableNumericVersion("0.6.0-rc.1")).toBeNull();
    expect(stableNumericVersion("1.0.0-alpha")).toBeNull();
    expect(stableNumericVersion("v1.2")).toBeNull();
    expect(stableNumericVersion(1.2)).toBeNull();
  });

  it("derives tracked majors from stable versions only, earliest created_at wins", () => {
    expect(deriveTrackedMajors(versionsDoc, "1.2.0")).toEqual([
      { major: "0", status: "unknown", released_at: "2019-01-02" },
      { major: "1", status: "current", released_at: "2020-06-01" },
    ]);
    // Bare versions array is accepted too.
    expect(deriveTrackedMajors(versionsDoc.versions, "1.2.0")).toEqual([
      { major: "0", status: "unknown", released_at: "2019-01-02" },
      { major: "1", status: "current", released_at: "2020-06-01" },
    ]);
    // A prerelease max_stable_version marks no major current.
    expect(deriveTrackedMajors(versionsDoc, "2.0.0-beta.1")).toEqual([
      { major: "0", status: "unknown", released_at: "2019-01-02" },
      { major: "1", status: "unknown", released_at: "2020-06-01" },
    ]);
    expect(deriveTrackedMajors(null, "1.0.0")).toEqual([]);
    expect(deriveTrackedMajors("nope", "1.0.0")).toEqual([]);
    expect(deriveTrackedMajors({ versions: "nope" }, "1.0.0")).toEqual([]);
  });

  it("resolves package identity from spec ecosystems or external_ids", () => {
    expect(cratesPackageName(makeRecord())).toBe("example");
    expect(
      cratesPackageName(
        makeRecord({ spec: { package_ecosystem: "Cargo", package_name: "candle-core" } }),
      ),
    ).toBe("candle-core");
    expect(
      cratesPackageName(
        makeRecord({ spec: { package_ecosystem: "cargo", package_name: "wasm-bindgen" } }),
      ),
    ).toBe("wasm-bindgen");
    expect(
      cratesPackageName(makeRecord({ spec: undefined, external_ids: { crates_crate: "ext-pkg" } })),
    ).toBe("ext-pkg");
    expect(
      cratesPackageName(
        makeRecord({
          spec: { package_ecosystem: "npm", package_name: "npm-pkg" },
          external_ids: { npm_package: "npm-pkg" },
        }),
      ),
    ).toBeNull();
    expect(cratesVersionsUrl("cranelift-codegen")).toBe(
      "https://crates.io/api/v1/crates/cranelift-codegen/versions",
    );
  });

  it("selects only crates records with a versions gap, capped by limit", () => {
    const records = [
      makeRecord({ id: "tech:zeta" }),
      makeRecord({
        id: "tech:complete",
        versions: {
          scheme: "semver",
          latest_stable: "1.0.0",
          tracked_majors: [{ major: "1", status: "current", released_at: "2020-01-01" }],
        },
      }),
      makeRecord({
        id: "tech:alpha",
        versions: { scheme: "semver", latest_stable: "1.2.0", tracked_majors: [] },
      }),
      makeRecord({
        id: "tech:npm-thing",
        spec: { package_ecosystem: "npm", package_name: "thing" },
        external_ids: { npm_package: "thing" },
      }),
    ];
    expect(selectRecords(records, 20).map((r) => r.id)).toEqual(["tech:alpha", "tech:zeta"]);
    expect(selectRecords(records, 1).map((r) => r.id)).toEqual(["tech:alpha"]);
  });

  it("builds drafts only for fields the record still misses", () => {
    const draft = buildDraft(makeRecord(), versionsDoc, crateDoc, OBSERVED_AT);
    expect(draft?.record_id).toBe("tech:example");
    expect(draft?.source_url).toBe("https://crates.io/api/v1/crates/example/versions");
    expect(Object.keys(draft?.fields ?? {})).toEqual([
      "versions.tracked_majors",
      "versions.latest_stable",
    ]);
    expect(draft?.fields["versions.latest_stable"]?.draft_after).toBe("1.2.0");
    expect(draft?.fields["versions.tracked_majors"]?.draft_after).toEqual([
      { major: "0", status: "unknown", released_at: "2019-01-02" },
      { major: "1", status: "current", released_at: "2020-06-01" },
    ]);

    // latest_stable already present: only tracked majors are drafted.
    const trackedOnly = buildDraft(
      makeRecord({
        versions: { scheme: "semver", latest_stable: "1.0.0", tracked_majors: [] },
      }),
      versionsDoc,
      crateDoc,
      OBSERVED_AT,
    );
    expect(Object.keys(trackedOnly?.fields ?? {})).toEqual(["versions.tracked_majors"]);

    // tracked_majors already present: only latest_stable is drafted.
    const latestOnly = buildDraft(
      makeRecord({
        versions: {
          scheme: "semver",
          latest_stable: null,
          tracked_majors: [{ major: "1", status: "current", released_at: "2020-06-01" }],
        },
      }),
      versionsDoc,
      crateDoc,
      OBSERVED_AT,
    );
    expect(Object.keys(latestOnly?.fields ?? {})).toEqual(["versions.latest_stable"]);

    const filled = buildDraft(
      makeRecord({
        versions: {
          scheme: "semver",
          latest_stable: "1.2.0",
          tracked_majors: [{ major: "1", status: "current", released_at: "2020-06-01" }],
        },
      }),
      versionsDoc,
      crateDoc,
      OBSERVED_AT,
    );
    expect(filled).toBeNull();
  });

  it("does not draft latest_stable from a prerelease max_stable_version", () => {
    const draft = buildDraft(
      makeRecord(),
      versionsDoc,
      { crate: { max_stable_version: "2.0.0-beta.1" } },
      OBSERVED_AT,
    );
    expect(Object.keys(draft?.fields ?? {})).toEqual(["versions.tracked_majors"]);
    expect(draft?.fields["versions.tracked_majors"]?.draft_after).toEqual([
      { major: "0", status: "unknown", released_at: "2019-01-02" },
      { major: "1", status: "unknown", released_at: "2020-06-01" },
    ]);
  });

  it("collectDrafts fetches sequentially and records errors without aborting", async () => {
    const records = [
      makeRecord({ id: "tech:alpha" }),
      makeRecord({
        id: "tech:beta",
        spec: { package_ecosystem: "crates.io", package_name: "beta" },
      }),
    ];
    const seen: string[] = [];
    const userAgents: (string | undefined)[] = [];
    const fetchFn = async (
      input: string,
      init?: { headers?: Record<string, string>; signal?: AbortSignal },
    ) => {
      seen.push(input);
      userAgents.push(init?.headers?.["User-Agent"]);
      if (input.includes("beta")) throw new Error("boom");
      const doc = input.endsWith("/versions") ? versionsDoc : crateDoc;
      return { ok: true, status: 200, json: async () => doc };
    };
    const { drafts, errors, summary } = await collectDrafts(records, {
      fetchFn,
      observedAt: OBSERVED_AT,
    });
    expect(seen).toEqual([
      "https://crates.io/api/v1/crates/example/versions",
      "https://crates.io/api/v1/crates/example",
      "https://crates.io/api/v1/crates/beta/versions",
    ]);
    expect(userAgents).toEqual([USER_AGENT, USER_AGENT, USER_AGENT]);
    expect(drafts.map((d) => d.record_id)).toEqual(["tech:alpha"]);
    expect(errors).toEqual([
      expect.objectContaining({
        record_id: "tech:beta",
        source_url: "https://crates.io/api/v1/crates/beta/versions",
        reason: "boom",
      }),
    ]);
    expect(summary).toMatchObject({
      selected: 2,
      succeeded: 1,
      failed: 1,
      drafted: { versions_tracked_majors: 1, versions_latest_stable: 1 },
    });
  });

  it("parses CLI args and rejects bad values", () => {
    expect(parseCliArgs([])).toMatchObject({ limit: 200, outDir: "staging/crates-versions" });
    expect(parseCliArgs(["--limit=9999"]).limit).toBe(500);
    expect(parseCliArgs(["--limit", "5", "--out", "staging/x", "--as-of=2026-12-13"])).toEqual({
      limit: 5,
      outDir: "staging/x",
      asOf: "2026-12-13",
      help: false,
    });
    expect(() => parseCliArgs(["--limit", "0"])).toThrow("--limit must be a positive integer");
    expect(() => parseCliArgs(["--as-of", "2026-02-30"])).toThrow(
      "--as-of must be a real YYYY-MM-DD calendar date",
    );
    expect(() => parseCliArgs(["--nope"])).toThrow("unknown argument: --nope");
  });
});
