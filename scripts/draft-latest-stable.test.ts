import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { describe, expect, it } from "vitest";
import type { FetchFn } from "./draft-latest-stable";
import {
  buildDraft,
  censusUnpinned,
  collectDrafts,
  cratesUrl,
  deriveLatestStable,
  enumerateUnpinned,
  isNumericDottedVersion,
  isUnpinned,
  parseCliArgs,
  pypiUrl,
  registryUrl,
  runExitDecision,
  sourceKindOf,
} from "./draft-latest-stable";

const OBSERVED_AT = "2026-12-13";

function makeRecord(overrides: Record<string, unknown> = {}): CatalogRecord {
  return {
    id: "tech:example",
    name: "Example",
    spec: { package_ecosystem: "npm", package_name: "example" },
    versions: { scheme: "semver", latest_stable: null, tracked_majors: [] },
    ...overrides,
  } as unknown as CatalogRecord;
}

function npmRecord(id: string, name: string): CatalogRecord {
  return makeRecord({ id, spec: { package_ecosystem: "npm", package_name: name } });
}

function pypiRecord(id: string, name: string, ecosystem = "pypi"): CatalogRecord {
  return makeRecord({ id, spec: { package_ecosystem: ecosystem, package_name: name } });
}

function cratesRecord(id: string, name: string, ecosystem = "crates.io"): CatalogRecord {
  return makeRecord({ id, spec: { package_ecosystem: ecosystem, package_name: name } });
}

describe("draft-latest-stable", () => {
  it("encodes registry URLs per ecosystem", () => {
    expect(registryUrl("@inertiajs/react")).toBe("https://registry.npmjs.org/%40inertiajs%2Freact");
    expect(pypiUrl("graphiti-core")).toBe("https://pypi.org/pypi/graphiti-core/json");
    expect(cratesUrl("sqlx")).toBe("https://crates.io/api/v1/crates/sqlx");
  });

  it("enumerates unpinned records and excludes the unversioned scheme and pinned records", () => {
    const records = [
      makeRecord({ id: "tech:unpinned-semver" }),
      makeRecord({
        id: "tech:unversioned",
        versions: { scheme: "unversioned", latest_stable: null, tracked_majors: [] },
      }),
      makeRecord({
        id: "tech:pinned",
        versions: { scheme: "semver", latest_stable: "1.2.3", tracked_majors: [] },
      }),
      makeRecord({
        id: "tech:blank-pin",
        versions: { scheme: "rolling", latest_stable: "  ", tracked_majors: [] },
      }),
      makeRecord({
        id: "resource:no-source",
        spec: { package_ecosystem: "apt", package_name: "apt" },
        versions: { scheme: "major_minor", latest_stable: null, tracked_majors: [] },
      }),
    ];
    expect(records.map(isUnpinned)).toEqual([true, false, false, true, true]);
    expect(enumerateUnpinned(records).map((r) => r.id)).toEqual([
      "resource:no-source",
      "tech:blank-pin",
      "tech:unpinned-semver",
    ]);
    expect(censusUnpinned(records)).toEqual({
      byEcosystem: { npm: 2, apt: 1 },
      byKind: { tech: 2, resource: 1 },
    });
  });

  it("classifies sourced ecosystems case-insensitively and the rest as none", () => {
    expect(sourceKindOf(npmRecord("tech:a", "a"))).toBe("npm");
    expect(sourceKindOf(pypiRecord("tech:b", "b", "PyPI"))).toBe("pypi");
    expect(sourceKindOf(pypiRecord("tech:c", "c", "pypi"))).toBe("pypi");
    expect(sourceKindOf(cratesRecord("tech:d", "d", "crates.io"))).toBe("crates");
    expect(sourceKindOf(cratesRecord("tech:e", "e", "Cargo"))).toBe("crates");
    expect(sourceKindOf(makeRecord({ spec: {} }))).toBe("none");
    expect(sourceKindOf(makeRecord({ spec: { package_ecosystem: "Maven Central" } }))).toBe("none");
  });

  it("npm: drafts dist-tags.latest when it is a stable semver", () => {
    const draft = buildDraft(
      npmRecord("tech:inertia", "@inertiajs/react"),
      { "dist-tags": { latest: "2.3.1" }, versions: { "2.3.1": {}, "3.0.0-beta.1": {} } },
      OBSERVED_AT,
    );
    expect(draft).toEqual({
      record_id: "tech:inertia",
      package_name: "@inertiajs/react",
      observed_at: OBSERVED_AT,
      source_url: "https://registry.npmjs.org/%40inertiajs%2Freact",
      fields: {
        "versions.latest_stable": {
          before: null,
          draft_after: "2.3.1",
          evidence_note: 'npm registry dist-tags.latest: "2.3.1"',
        },
      },
    });
  });

  it("npm: prerelease dist-tag is skipped in favour of the highest stable version key", () => {
    const derived = deriveLatestStable("npm", {
      "dist-tags": { latest: "3.0.0-beta.1" },
      versions: { "2.0.0": {}, "2.3.1": {}, "3.0.0-beta.1": {}, "2.3.0": {} },
    });
    expect(derived?.version).toBe("2.3.1");
    expect(derived?.evidence_note).toContain("3.0.0-beta.1");
    expect(derived?.evidence_note).toContain("not drafted as latest_stable");
  });

  it("npm: no draft when the dist-tag is a prerelease and no version key is stable", () => {
    expect(
      deriveLatestStable("npm", {
        "dist-tags": { latest: "1.0.0-alpha.1" },
        versions: { "1.0.0-alpha.1": {}, "0.9.0-beta.2": {} },
      }),
    ).toBeNull();
    expect(deriveLatestStable("npm", { versions: { "1.0.0": {} } })).toBeNull();
    expect(buildDraft(npmRecord("tech:a", "a"), { "dist-tags": {} }, OBSERVED_AT)).toBeNull();
  });

  it("pypi: drafts numeric-dotted info.version and skips prerelease markers", () => {
    expect(deriveLatestStable("pypi", { info: { version: "21.3.0" } })?.version).toBe("21.3.0");
    expect(deriveLatestStable("pypi", { info: { version: "21.3.0" } })?.evidence_note).toContain(
      "pypi info.version",
    );
    for (const prerelease of [
      "1.0a1",
      "1.0b2",
      "1.0rc1",
      "2.0.dev0",
      "1.0-alpha",
      "1.0.post1",
      "1!2.0",
      "v1.2.3",
    ]) {
      expect(deriveLatestStable("pypi", { info: { version: prerelease } })).toBeNull();
      expect(isNumericDottedVersion(prerelease)).toBe(false);
    }
    expect(isNumericDottedVersion("2024.10.3")).toBe(true);
    expect(
      buildDraft(
        pypiRecord("tech:arrow", "pyarrow", "PyPI"),
        { info: { version: "18.1.0rc1" } },
        OBSERVED_AT,
      ),
    ).toBeNull();
  });

  it("crates: uses max_stable_version, falls back to a stable-looking newest_version only", () => {
    expect(
      deriveLatestStable("crates", {
        crate: { max_stable_version: "0.8.6", newest_version: "0.9.0-alpha.1" },
      })?.version,
    ).toBe("0.8.6");
    expect(
      deriveLatestStable("crates", {
        crate: { max_stable_version: null, newest_version: "0.8.6" },
      })?.evidence_note,
    ).toContain("newest_version");
    expect(
      deriveLatestStable("crates", {
        crate: { max_stable_version: "1.0.0-beta.1", newest_version: "1.0.0-rc.1" },
      }),
    ).toBeNull();
    expect(
      buildDraft(
        cratesRecord("tech:sqlx", "sqlx"),
        { crate: { max_stable_version: "0.8.6", newest_version: "0.8.6" } },
        OBSERVED_AT,
      )?.source_url,
    ).toBe("https://crates.io/api/v1/crates/sqlx");
  });

  it("collects sequentially, continues past a 404, and partitions no-source records", async () => {
    const calls: string[] = [];
    const fetchFn: FetchFn = async (input) => {
      calls.push(input);
      if (input.includes("missing-pkg")) {
        return { ok: false, status: 404, json: async () => ({}) };
      }
      const host = new URL(input).hostname;
      if (host === "registry.npmjs.org") {
        return {
          ok: true,
          status: 200,
          json: async () => ({ "dist-tags": { latest: "1.4.0" }, versions: { "1.4.0": {} } }),
        };
      }
      if (host === "pypi.org") {
        return { ok: true, status: 200, json: async () => ({ info: { version: "2.0.0" } }) };
      }
      return {
        ok: true,
        status: 200,
        json: async () => ({ crate: { max_stable_version: "0.8.6", newest_version: "0.8.6" } }),
      };
    };
    const records = [
      cratesRecord("tech:sqlx", "sqlx"),
      makeRecord({
        id: "tech:ada",
        spec: {},
        versions: { scheme: "major_minor", latest_stable: null },
      }),
      pypiRecord("tech:arrow", "pyarrow", "PyPI"),
      npmRecord("tech:missing", "missing-pkg"),
      npmRecord("tech:inertia", "@inertiajs/react"),
      makeRecord({
        id: "tech:pinned",
        versions: { scheme: "semver", latest_stable: "9.9.9" },
      }),
    ];

    const { file } = await collectDrafts(records, {
      fetchFn,
      limit: 500,
      observedAt: OBSERVED_AT,
    });

    // Sequential id order over sourced candidates only; 404 does not abort.
    expect(calls).toEqual([
      "https://pypi.org/pypi/pyarrow/json",
      "https://registry.npmjs.org/%40inertiajs%2Freact",
      "https://registry.npmjs.org/missing-pkg",
      "https://crates.io/api/v1/crates/sqlx",
    ]);
    expect(file.drafts.map((d) => d.record_id)).toEqual([
      "tech:arrow",
      "tech:inertia",
      "tech:sqlx",
    ]);
    expect(file.drafts.map((d) => d.fields["versions.latest_stable"].draft_after)).toEqual([
      "2.0.0",
      "1.4.0",
      "0.8.6",
    ]);
    expect(file.errors).toEqual([
      {
        record_id: "tech:missing",
        package_name: "missing-pkg",
        source_url: "https://registry.npmjs.org/missing-pkg",
        reason: "HTTP 404",
      },
    ]);
    expect(file.summary.unpinned_total).toBe(5);
    expect(file.summary.sourced_total).toBe(4);
    expect(file.summary.no_source_ids).toEqual(["tech:ada"]);
    expect(file.summary.no_source_count).toBe(1);
    expect(file.summary.selected).toBe(4);
    expect(file.summary.succeeded).toBe(3);
    expect(file.summary.failed).toBe(1);
    expect(file.summary.drafted).toEqual({ versions_latest_stable: 3 });
    expect(file.summary.skipped_no_stable_ids).toEqual([]);
    expect(file.summary.census_by_kind).toEqual({ tech: 5 });
  });

  it("records fetched-but-no-stable records without a draft", async () => {
    const fetchFn: FetchFn = async () => ({
      ok: true,
      status: 200,
      json: async () => ({ info: { version: "1.0rc1" } }),
    });
    const { file } = await collectDrafts([pypiRecord("tech:espnet", "espnet")], {
      fetchFn,
      observedAt: OBSERVED_AT,
    });
    expect(file.drafts).toEqual([]);
    expect(file.errors).toEqual([]);
    expect(file.summary.skipped_no_stable_ids).toEqual(["tech:espnet"]);
    expect(file.summary.succeeded).toBe(0);
  });

  it("exit decision is 1 only when all fetches failed", () => {
    expect(runExitDecision({ succeeded: 0, failed: 3 }).exitCode).toBe(1);
    expect(runExitDecision({ succeeded: 2, failed: 1 }).exitCode).toBe(0);
    expect(runExitDecision({ succeeded: 2, failed: 0 })).toEqual({
      exitCode: 0,
      partial: false,
      message: null,
    });
  });

  it("parses --limit and --out, clamps the limit, and rejects bad values", () => {
    expect(parseCliArgs([])).toEqual({
      limit: 500,
      outDir: "staging/latest-stable-targeted",
      help: false,
    });
    expect(parseCliArgs(["--limit", "7", "--out=staging/x"])).toEqual({
      limit: 7,
      outDir: "staging/x",
      help: false,
    });
    expect(parseCliArgs(["--limit=9999"]).limit).toBe(500);
    expect(() => parseCliArgs(["--limit", "0"])).toThrow("--limit must be a positive integer");
    expect(() => parseCliArgs(["--limit"])).toThrow("--limit requires a value");
    expect(() => parseCliArgs(["--nope"])).toThrow("unknown argument: --nope");
  });
});
