import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { describe, expect, it } from "vitest";
import {
  buildDraft,
  collectDrafts,
  derivePypiTrackedMajors,
  parseCliArgs,
  pypiMaintainerName,
  pypiPackageName,
  selectRecords,
  simplePypiSpdx,
  stableNumericVersion,
} from "./draft-pypi-backfill";

const OBSERVED_AT = "2026-12-13";

function makeRecord(overrides: Record<string, unknown> = {}): CatalogRecord {
  return {
    id: "tech:example",
    name: "Example",
    spec: { package_ecosystem: "PyPI", package_name: "example" },
    license: { spdx: null, status: "unknown", evidence_ids: [] },
    links: { documentation: null },
    versions: { scheme: "semver", latest_stable: null, tracked_majors: [] },
    ...overrides,
  } as unknown as CatalogRecord;
}

const fullDoc = {
  info: {
    version: "3.14.5",
    license: "MIT",
    maintainer: "Alice Dev <alice@example.com>",
    author: "Bob",
    classifiers: ["License :: OSI Approved :: MIT License"],
  },
  releases: {
    "1.0.0": [{ upload_time: "2020-01-02T03:04:05" }],
    "1.2.0": [{ upload_time: "2020-06-01T00:00:00" }],
    "2.0b1": [{ upload_time: "2021-01-01T00:00:00" }],
    "2.1.0": [{ upload_time: "2021-03-04T00:00:00" }, { upload_time: "2021-02-01T00:00:00" }],
    "3.14.5": [{ upload_time_iso_8601: "2025-05-01T12:00:00Z" }],
    weird: [{ upload_time: "2019-01-01T00:00:00" }],
  },
};

describe("draft-pypi-backfill", () => {
  it("accepts only numeric-dotted stable versions", () => {
    expect(stableNumericVersion("3.14.5")).toBe("3.14.5");
    expect(stableNumericVersion("2")).toBe("2");
    expect(stableNumericVersion("2.0b1")).toBeNull();
    expect(stableNumericVersion("1.0a1")).toBeNull();
    expect(stableNumericVersion("v1.2")).toBeNull();
    expect(stableNumericVersion(3)).toBeNull();
  });

  it("derives tracked majors from stable releases only, earliest upload wins", () => {
    expect(derivePypiTrackedMajors(fullDoc.releases, "3.14.5")).toEqual([
      { major: "1", status: "unknown", released_at: "2020-01-02" },
      { major: "2", status: "unknown", released_at: "2021-02-01" },
      { major: "3", status: "current", released_at: "2025-05-01" },
    ]);
    expect(derivePypiTrackedMajors(fullDoc.releases, "2.0b1")).toEqual([
      { major: "1", status: "unknown", released_at: "2020-01-02" },
      { major: "2", status: "unknown", released_at: "2021-02-01" },
      { major: "3", status: "unknown", released_at: "2025-05-01" },
    ]);
    expect(derivePypiTrackedMajors(null, "1.0")).toEqual([]);
    expect(derivePypiTrackedMajors("nope", "1.0")).toEqual([]);
  });

  it("filters license strings and maintainer names conservatively", () => {
    expect(simplePypiSpdx("MIT")).toBe("MIT");
    expect(simplePypiSpdx("(MIT OR Apache-2.0)")).toBe("(MIT OR Apache-2.0)");
    expect(simplePypiSpdx("UNKNOWN")).toBeNull();
    expect(simplePypiSpdx("SEE LICENSE IN LICENSE.txt")).toBeNull();
    expect(simplePypiSpdx("https://example.com/license")).toBeNull();
    expect(pypiMaintainerName({ maintainer: "Alice <a@x.io>", author: "Bob" })).toBe("Alice");
    expect(pypiMaintainerName({ maintainer: "", author: "Bob <b@x.io>" })).toBe("Bob");
    expect(pypiMaintainerName({ maintainer: "alice@x.io" })).toBeNull();
    expect(pypiMaintainerName({})).toBeNull();
  });

  it("resolves package identity from spec or external_ids", () => {
    expect(pypiPackageName(makeRecord())).toBe("example");
    expect(
      pypiPackageName(makeRecord({ spec: undefined, external_ids: { pypi_package: "ext-pkg" } })),
    ).toBe("ext-pkg");
    expect(
      pypiPackageName(
        makeRecord({
          spec: { package_ecosystem: "npm", package_name: "npm-pkg" },
          external_ids: { npm_package: "npm-pkg" },
        }),
      ),
    ).toBeNull();
  });

  it("selects only PyPI records with a gap, capped by limit", () => {
    const records = [
      makeRecord({ id: "tech:zeta" }),
      makeRecord({
        id: "tech:complete",
        maintainer: { name: "Acme", type: "company", url: "https://acme.example" },
        license: { spdx: "MIT", status: "verified", evidence_ids: [] },
        versions: {
          scheme: "semver",
          latest_stable: "1.0.0",
          tracked_majors: [{ major: "1", status: "current", released_at: "2020-01-01" }],
        },
      }),
      makeRecord({ id: "tech:alpha" }),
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
    const draft = buildDraft(makeRecord(), fullDoc, OBSERVED_AT);
    expect(draft?.record_id).toBe("tech:example");
    expect(draft?.source_url).toBe("https://pypi.org/pypi/example/json");
    expect(Object.keys(draft?.fields ?? {})).toEqual([
      "versions.tracked_majors",
      "versions.latest_stable",
      "license.spdx",
      "maintainer",
    ]);
    expect(draft?.fields["maintainer"]?.draft_after).toEqual({
      name: "Alice Dev",
      type: "unknown",
    });
    expect(draft?.fields["versions.latest_stable"]?.draft_after).toBe("3.14.5");

    const filled = buildDraft(
      makeRecord({
        maintainer: { name: "Acme", type: "company", url: "https://acme.example" },
        license: { spdx: "BSD-3-Clause", status: "verified", evidence_ids: [] },
        versions: {
          scheme: "semver",
          latest_stable: "3.14.5",
          tracked_majors: [{ major: "3", status: "current", released_at: "2025-05-01" }],
        },
      }),
      fullDoc,
      OBSERVED_AT,
    );
    expect(filled).toBeNull();
  });

  it("falls back to the OSI classifier allowlist when info.license is empty", () => {
    const doc = {
      info: { ...fullDoc.info, license: "", classifiers: fullDoc.info.classifiers },
      releases: fullDoc.releases,
    };
    const draft = buildDraft(makeRecord(), doc, OBSERVED_AT);
    expect(draft?.fields["license.spdx"]?.draft_after).toBe("MIT");
  });

  it("collectDrafts fetches sequentially and records errors without aborting", async () => {
    const records = [
      makeRecord({ id: "tech:alpha" }),
      makeRecord({
        id: "tech:beta",
        spec: { package_ecosystem: "PyPI", package_name: "beta" },
      }),
    ];
    const seen: string[] = [];
    const fetchFn = async (input: string) => {
      seen.push(input);
      if (input.includes("beta")) throw new Error("boom");
      return { ok: true, status: 200, json: async () => fullDoc };
    };
    const { drafts, errors, summary } = await collectDrafts(records, {
      fetchFn,
      observedAt: OBSERVED_AT,
    });
    expect(seen).toEqual(["https://pypi.org/pypi/example/json", "https://pypi.org/pypi/beta/json"]);
    expect(drafts.map((d) => d.record_id)).toEqual(["tech:alpha"]);
    expect(errors).toEqual([expect.objectContaining({ record_id: "tech:beta", reason: "boom" })]);
    expect(summary).toMatchObject({ selected: 2, succeeded: 1, failed: 1 });
  });

  it("parses CLI args and rejects bad values", () => {
    expect(parseCliArgs([])).toMatchObject({ limit: 200, outDir: "staging/pypi-backfill" });
    expect(parseCliArgs(["--limit=9999"]).limit).toBe(500);
    expect(() => parseCliArgs(["--limit", "0"])).toThrow("--limit must be a positive integer");
    expect(() => parseCliArgs(["--as-of", "2026-02-30"])).toThrow(
      "--as-of must be a real YYYY-MM-DD calendar date",
    );
    expect(() => parseCliArgs(["--nope"])).toThrow("unknown argument: --nope");
  });
});
