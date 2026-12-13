import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { describe, expect, it } from "vitest";
import {
  buildDraft,
  collectDrafts,
  compareVersions,
  deriveGoTrackedMajors,
  deriveMavenTrackedMajors,
  derivePackagistTrackedMajors,
  deriveTrackedMajors,
  ecosystemKeyFromSpec,
  escapeGoModulePath,
  type FetchedPackage,
  hexEntries,
  identityFromPurl,
  mavenCoordinates,
  nugetEntries,
  nugetLatestVersion,
  packageIdentity,
  packagistCoordinates,
  parseCliArgs,
  rubygemsEntries,
  selectRecords,
  stableNumericVersion,
} from "./draft-other-tracked";

const OBSERVED_AT = "2026-12-13";

function makeRecord(overrides: Record<string, unknown> = {}): CatalogRecord {
  return {
    id: "tech:example",
    name: "Example",
    spec: { package_ecosystem: "Go", package_name: "example.com/x" },
    license: { spdx: null, status: "unknown", evidence_ids: [] },
    links: { documentation: null },
    versions: { scheme: "semver", latest_stable: null, tracked_majors: [] },
    ...overrides,
  } as unknown as CatalogRecord;
}

const goList = ["v1.9.0", "v1.12.1", "v0.0.0-20240101000000-abcdef1234", "v2.0.0", "v1.10.0"].join(
  "\n",
);
const goLatestTime = "2026-08-17T08:24:05Z";

const mavenDoc = {
  response: {
    docs: [
      { v: "33.4.8-jre", timestamp: 1744651522422 },
      { v: "32.1.3", timestamp: 1685577600000 },
      { v: "31.1", timestamp: 1640995200000 },
      { v: "33.0.0-android", timestamp: 1693526400000 },
      { v: "32.0.1", timestamp: 1672531200000 },
    ],
  },
};

const rubygemsDoc = [
  { number: "3.2.0", created_at: "2024-03-01T00:00:00.000Z", built_at: "2024-03-01T00:00:00.000Z" },
  { number: "3.1.0", created_at: "2023-05-01T00:00:00.000Z", built_at: "2023-05-01T00:00:00.000Z" },
  { number: "2.0.0.beta1", created_at: "2022-01-01T00:00:00.000Z" },
  { number: "2.9.4", created_at: "2022-06-01T00:00:00.000Z", built_at: "2022-06-01T00:00:00.000Z" },
];

const nugetFlatDoc = { versions: ["1.0.0", "2.0.0-beta", "2.1.0", "8.9.1", "9.0.0"] };
const nugetSearchDoc = { data: [{ id: "Polly", version: "9.0.0" }] };

const hexDoc = {
  releases: [
    { version: "1.20.6", inserted_at: "2026-12-12T11:10:54.242324Z" },
    { version: "1.20.5", inserted_at: "2026-12-10T10:20:14.341639Z" },
    { version: "1.21.0-rc.1", inserted_at: "2026-12-13T00:00:00.000000Z" },
    { version: "1.19.0", inserted_at: "2025-01-15T00:00:00.000000Z" },
    { version: "0.9.0", inserted_at: "2020-02-02T00:00:00.000000Z" },
  ],
};

const packagistDoc = {
  package: {
    versions: {
      "v3.8.0": { version: "v3.8.0", time: "2026-11-14T11:18:54+00:00" },
      "3.7.1": { version: "3.7.1", time: "2026-01-01T00:00:00+00:00" },
      "4.0.x-dev": { version: "4.0.x-dev", time: "2026-12-01T00:00:00+00:00" },
      "2.20.0": { version: "2.20.0", time: "2023-03-03T00:00:00+00:00" },
      "dev-main": { version: "dev-main", time: "2026-12-10T00:00:00+00:00" },
    },
  },
};

describe("draft-other-tracked", () => {
  it("accepts only numeric-dotted stable versions and compares them numerically", () => {
    expect(stableNumericVersion("3.14.5")).toBe("3.14.5");
    expect(stableNumericVersion("2")).toBe("2");
    expect(stableNumericVersion("2.0.0-beta")).toBeNull();
    expect(stableNumericVersion("33.4.8-jre")).toBeNull();
    expect(stableNumericVersion("v1.2")).toBeNull();
    expect(stableNumericVersion(3)).toBeNull();
    expect(compareVersions("1.10.0", "1.9.9")).toBeGreaterThan(0);
    expect(compareVersions("1.2", "1.2.0")).toBe(0);
    expect(compareVersions("2.0.0", "10.0.0")).toBeLessThan(0);
  });

  it("escapes Go module paths per the proxy protocol", () => {
    expect(escapeGoModulePath("github.com/stretchr/testify")).toBe("github.com/stretchr/testify");
    expect(escapeGoModulePath("github.com/Azure/Azure-SDK")).toBe(
      "github.com/!azure/!azure-!s!d!k",
    );
    expect(escapeGoModulePath("example.com/a!b")).toBe("example.com/a!!b");
  });

  it("derives Go majors from the list, stamping only the @latest date", () => {
    expect(deriveGoTrackedMajors(goList, "v1.12.1", goLatestTime)).toEqual([
      { major: "1", status: "current", released_at: "2026-08-17" },
      { major: "2", status: "unknown", released_at: null },
    ]);
    // Non-stable latest: no current major, no date stamp.
    expect(deriveGoTrackedMajors(goList, null, goLatestTime)).toEqual([
      { major: "1", status: "unknown", released_at: null },
      { major: "2", status: "unknown", released_at: null },
    ]);
    expect(deriveGoTrackedMajors("", "v1.0.0", goLatestTime)).toEqual([]);
    expect(deriveGoTrackedMajors(42, "v1.0.0", goLatestTime)).toEqual([]);
  });

  it("derives Maven majors from gav docs, ignoring suffixed versions", () => {
    const { majors, latestStable } = deriveMavenTrackedMajors(mavenDoc);
    expect(latestStable).toBe("32.1.3");
    expect(majors).toEqual([
      { major: "31", status: "unknown", released_at: "2022-01-01" },
      { major: "32", status: "current", released_at: "2023-01-01" },
    ]);
    expect(deriveMavenTrackedMajors({ response: { docs: [] } })).toEqual({
      majors: [],
      latestStable: null,
    });
    expect(deriveMavenTrackedMajors("nope").majors).toEqual([]);
  });

  it("derives RubyGems majors from the versions array, earliest created_at wins", () => {
    const entries = rubygemsEntries(rubygemsDoc);
    expect(deriveTrackedMajors(entries, entries[0]?.version)).toEqual([
      { major: "2", status: "unknown", released_at: "2022-06-01" },
      { major: "3", status: "current", released_at: "2023-05-01" },
    ]);
    expect(rubygemsEntries({ not: "array" })).toEqual([]);
  });

  it("derives NuGet majors dateless from the flat container, latest id-guarded", () => {
    const entries = nugetEntries(nugetFlatDoc);
    expect(nugetLatestVersion(nugetSearchDoc, "polly")).toBe("9.0.0");
    expect(deriveTrackedMajors(entries, nugetLatestVersion(nugetSearchDoc, "Polly"))).toEqual([
      { major: "1", status: "unknown", released_at: null },
      { major: "2", status: "unknown", released_at: null },
      { major: "8", status: "unknown", released_at: null },
      { major: "9", status: "current", released_at: null },
    ]);
    expect(nugetLatestVersion({ data: [{ id: "Other", version: "1.0.0" }] }, "Polly")).toBeNull();
    expect(nugetLatestVersion({ data: [] }, "Polly")).toBeNull();
    expect(nugetEntries({ versions: "no" })).toEqual([]);
  });

  it("derives Hex majors from releases, earliest inserted_at wins", () => {
    const entries = hexEntries(hexDoc);
    expect(entries[0]?.version).toBe("1.20.6");
    expect(deriveTrackedMajors(entries, entries[0]?.version)).toEqual([
      { major: "0", status: "unknown", released_at: "2020-02-02" },
      { major: "1", status: "current", released_at: "2025-01-15" },
    ]);
    expect(hexEntries({})).toEqual([]);
  });

  it("derives Packagist majors from the versions map, v-prefix stripped", () => {
    const { majors, latestStable } = derivePackagistTrackedMajors(packagistDoc);
    expect(latestStable).toBe("3.8.0");
    expect(majors).toEqual([
      { major: "2", status: "unknown", released_at: "2023-03-03" },
      { major: "3", status: "current", released_at: "2026-01-01" },
    ]);
    expect(derivePackagistTrackedMajors({ package: {} }).majors).toEqual([]);
  });

  it("resolves identity from spec ecosystem variants (cargo is not go)", () => {
    const cases: Array<[string, string, string]> = [
      ["Maven Central", "com.google.guava:guava", "maven"],
      ["maven", "a:b", "maven"],
      ["Go module", "github.com/x/y", "go"],
      ["go", "example.com/x", "go"],
      ["Go", "example.com/x", "go"],
      ["NuGet", "Polly", "nuget"],
      ["nuget", "Polly", "nuget"],
      ["RubyGems", "devise", "rubygems"],
      ["rubygems", "devise", "rubygems"],
      ["Hex", "plug", "hex"],
      ["Packagist", "doctrine/orm", "packagist"],
      ["Composer", "propel/propel", "packagist"],
    ];
    for (const [eco, name, key] of cases) {
      expect(
        packageIdentity(makeRecord({ spec: { package_ecosystem: eco, package_name: name } })),
      ).toEqual({
        ecosystem: key,
        packageName: name,
      });
      expect(ecosystemKeyFromSpec(eco)).toBe(key);
    }
    expect(ecosystemKeyFromSpec("Cargo")).toBeNull();
    expect(ecosystemKeyFromSpec("cargo")).toBeNull();
    expect(ecosystemKeyFromSpec("npm")).toBeNull();
    expect(ecosystemKeyFromSpec(undefined)).toBeNull();
    expect(
      packageIdentity(
        makeRecord({ spec: { package_ecosystem: "Cargo", package_name: "candle-core" } }),
      ),
    ).toBeNull();
  });

  it("falls back to purl identity and strips @version", () => {
    expect(identityFromPurl("pkg:maven/com.google.guava/guava@33.0.0")).toEqual({
      ecosystem: "maven",
      packageName: "com.google.guava:guava",
    });
    expect(identityFromPurl("pkg:nuget/Polly")).toEqual({
      ecosystem: "nuget",
      packageName: "Polly",
    });
    expect(identityFromPurl("pkg:gem/devise")).toEqual({
      ecosystem: "rubygems",
      packageName: "devise",
    });
    expect(identityFromPurl("pkg:golang/github.com/spf13/viper@v1.21.0")).toEqual({
      ecosystem: "go",
      packageName: "github.com/spf13/viper",
    });
    expect(identityFromPurl("pkg:composer/doctrine/orm")).toEqual({
      ecosystem: "packagist",
      packageName: "doctrine/orm",
    });
    expect(identityFromPurl("pkg:npm/foo")).toBeNull();
    expect(identityFromPurl(undefined)).toBeNull();
    // Spec identity wins over purl.
    expect(
      packageIdentity(
        makeRecord({
          spec: { package_ecosystem: "maven", package_name: "a:b" },
          external_ids: { purl: "pkg:nuget/Polly" },
        }),
      ),
    ).toEqual({ ecosystem: "maven", packageName: "a:b" });
    // Purl-only record (no spec at all).
    expect(
      packageIdentity(
        makeRecord({ spec: undefined, external_ids: { purl: "pkg:nuget/Avalonia" } }),
      ),
    ).toEqual({ ecosystem: "nuget", packageName: "Avalonia" });
  });

  it("validates maven and packagist coordinate shapes", () => {
    expect(mavenCoordinates("com.google.guava:guava")).toEqual({
      group: "com.google.guava",
      artifact: "guava",
    });
    expect(mavenCoordinates("no-colon")).toBeNull();
    expect(mavenCoordinates("a:b:c")).toBeNull();
    expect(packagistCoordinates("doctrine/orm")).toEqual({ vendor: "doctrine", project: "orm" });
    expect(packagistCoordinates("orm")).toBeNull();
  });

  it("selects only identity records with a versions gap, capped by limit", () => {
    const complete = {
      versions: {
        scheme: "semver",
        latest_stable: "1.0.0",
        tracked_majors: [{ major: "1", status: "current", released_at: "2020-01-01" }],
      },
    };
    const records = [
      makeRecord({ id: "tech:zeta" }),
      makeRecord({ id: "tech:complete", ...complete }),
      makeRecord({ id: "tech:alpha" }),
      makeRecord({
        id: "tech:npm-thing",
        spec: { package_ecosystem: "npm", package_name: "thing" },
      }),
      makeRecord({
        id: "tech:beta-latest-gap",
        versions: {
          scheme: "semver",
          latest_stable: null,
          tracked_majors: [{ major: "1", status: "current", released_at: "2020-01-01" }],
        },
      }),
    ];
    const selected = selectRecords(records, 20).map((r) => r.id);
    expect([...selected].sort()).toEqual(["tech:alpha", "tech:beta-latest-gap", "tech:zeta"]);
    expect(selectRecords(records, 1)).toHaveLength(1);
  });

  it("builds drafts only for fields the record still misses", () => {
    const goFetched: FetchedPackage = {
      ecosystem: "go",
      packageName: "github.com/stretchr/testify",
      sourceUrl: "https://proxy.golang.org/github.com/stretchr/testify/@v/list",
      entries: [
        { version: "1.12.1", date: null },
        { version: "2.0.0", date: null },
      ],
      latestVersion: "1.12.1",
      latestDate: "2026-08-17",
    };
    const draft = buildDraft(makeRecord(), goFetched, OBSERVED_AT);
    expect(draft?.record_id).toBe("tech:example");
    expect(draft?.ecosystem).toBe("go");
    expect(draft?.source_url).toBe(goFetched.sourceUrl);
    expect(draft?.fields["versions.tracked_majors"]?.draft_after).toEqual([
      { major: "1", status: "current", released_at: "2026-08-17" },
      { major: "2", status: "unknown", released_at: null },
    ]);
    expect(draft?.fields["versions.tracked_majors"]?.evidence_note).toContain("proxy.golang.org");
    expect(draft?.fields["versions.tracked_majors"]?.evidence_note).toContain(
      "github.com/stretchr/testify",
    );
    expect(draft?.fields["versions.latest_stable"]?.draft_after).toBe("1.12.1");

    const trackedOnly = buildDraft(
      makeRecord({
        versions: {
          scheme: "semver",
          latest_stable: null,
          tracked_majors: [{ major: "1", status: "current", released_at: "2020-01-01" }],
        },
      }),
      goFetched,
      OBSERVED_AT,
    );
    expect(Object.keys(trackedOnly?.fields ?? {})).toEqual(["versions.latest_stable"]);

    const filled = buildDraft(
      makeRecord({
        versions: {
          scheme: "semver",
          latest_stable: "1.12.1",
          tracked_majors: [{ major: "1", status: "current", released_at: "2026-08-17" }],
        },
      }),
      goFetched,
      OBSERVED_AT,
    );
    expect(filled).toBeNull();
  });

  it("collectDrafts fetches per ecosystem sequentially and records errors without aborting", async () => {
    const seen: string[] = [];
    const fetchFn = async (input: string) => {
      seen.push(input);
      const ok = (doc: unknown) => ({
        ok: true,
        status: 200,
        json: async () => doc,
        text: async () => JSON.stringify(doc),
      });
      if (input.includes("proxy.golang.org") && input.includes("bleve")) {
        return { ok: false, status: 404, json: async () => ({}), text: async () => "not found" };
      }
      if (input.includes("proxy.golang.org") && input.endsWith("/@v/list")) {
        return { ok: true, status: 200, json: async () => ({}), text: async () => goList };
      }
      if (input.includes("proxy.golang.org") && input.endsWith("/@latest")) {
        return ok({ Version: "v1.12.1", Time: goLatestTime });
      }
      if (input.includes("search.maven.org") && input.includes("ehcache")) {
        return ok({
          response: {
            docs: [
              { v: "3.11.0", timestamp: 1735689600000 },
              { v: "2.10.5", timestamp: 1546300800000 },
            ],
          },
        });
      }
      if (input.includes("search.maven.org") && input.includes("guava")) {
        return ok({
          response: {
            docs: [
              { v: "33.4.8-jre", timestamp: 1744651522422 },
              { v: "33.4.8-android", timestamp: 1744650919688 },
            ],
          },
        });
      }
      if (input.includes("azuresearch-usnc.nuget.org") && input.includes("Serilog")) {
        throw new Error("search down");
      }
      if (input.includes("azuresearch-usnc.nuget.org")) return ok(nugetSearchDoc);
      if (input.includes("v3-flatcontainer")) return ok(nugetFlatDoc);
      if (input.includes("rubygems.org")) return ok(rubygemsDoc);
      if (input.includes("hex.pm")) return ok(hexDoc);
      if (input.includes("packagist.org")) return ok(packagistDoc);
      throw new Error(`unexpected url: ${input}`);
    };

    const complete = {
      versions: {
        scheme: "semver",
        latest_stable: "1.0.0",
        tracked_majors: [{ major: "1", status: "current" }],
      },
    };
    const records = [
      makeRecord({
        id: "tech:01-go",
        spec: { package_ecosystem: "Go module", package_name: "github.com/stretchr/testify" },
      }),
      makeRecord({
        id: "tech:02-maven",
        spec: { package_ecosystem: "Maven Central", package_name: "org.ehcache:ehcache" },
      }),
      makeRecord({
        id: "tech:03-nuget",
        spec: { package_ecosystem: "NuGet", package_name: "Polly" },
      }),
      makeRecord({
        id: "tech:04-nuget-searchdown",
        spec: { package_ecosystem: "nuget", package_name: "Serilog" },
      }),
      makeRecord({
        id: "tech:05-rubygems",
        spec: { package_ecosystem: "RubyGems", package_name: "grape" },
      }),
      makeRecord({
        id: "tech:06-hex",
        spec: { package_ecosystem: "Hex", package_name: "plug" },
      }),
      makeRecord({
        id: "tech:07-packagist",
        spec: { package_ecosystem: "Packagist", package_name: "doctrine/orm" },
        versions: { scheme: "semver", latest_stable: "3.8.0", tracked_majors: [] },
      }),
      makeRecord({
        id: "tech:08-go-bleve",
        spec: { package_ecosystem: "Go module", package_name: "github.com/bleve/bleve/v2" },
      }),
      makeRecord({
        id: "tech:09-maven-shape",
        spec: { package_ecosystem: "Maven Central", package_name: "not-a-coordinate" },
      }),
      makeRecord({
        id: "tech:10-maven-guava",
        spec: { package_ecosystem: "Maven Central", package_name: "com.google.guava:guava" },
        versions: { scheme: "semver", latest_stable: "33.8.0", tracked_majors: [] },
      }),
      makeRecord({
        id: "tech:11-complete",
        spec: { package_ecosystem: "Hex", package_name: "cowboy" },
        ...complete,
      }),
    ];

    const { drafts, errors, summary } = await collectDrafts(records, {
      fetchFn,
      observedAt: OBSERVED_AT,
    });

    expect(summary.selected).toBe(10);
    expect(summary.succeeded).toBe(7);
    expect(summary.failed).toBe(3);
    expect(drafts.map((d) => d.record_id)).toEqual([
      "tech:01-go",
      "tech:02-maven",
      "tech:03-nuget",
      "tech:04-nuget-searchdown",
      "tech:05-rubygems",
      "tech:06-hex",
      "tech:07-packagist",
    ]);

    const byId = new Map(drafts.map((d) => [d.record_id, d]));
    expect(byId.get("tech:02-maven")?.fields["versions.latest_stable"]?.draft_after).toBe("3.11.0");
    expect(byId.get("tech:03-nuget")?.fields["versions.latest_stable"]?.draft_after).toBe("9.0.0");
    // NuGet search failure: tracked still drafted, all unknown, no latest.
    const serilog = byId.get("tech:04-nuget-searchdown");
    expect(serilog?.fields["versions.latest_stable"]).toBeUndefined();
    expect(serilog?.fields["versions.tracked_majors"]?.draft_after).toEqual([
      { major: "1", status: "unknown", released_at: null },
      { major: "2", status: "unknown", released_at: null },
      { major: "8", status: "unknown", released_at: null },
      { major: "9", status: "unknown", released_at: null },
    ]);
    expect(byId.get("tech:05-rubygems")?.fields["versions.latest_stable"]?.draft_after).toBe(
      "3.2.0",
    );
    expect(byId.get("tech:06-hex")?.fields["versions.latest_stable"]?.draft_after).toBe("1.20.6");
    // Packagist record already has latest_stable: tracked only.
    expect(Object.keys(byId.get("tech:07-packagist")?.fields ?? {})).toEqual([
      "versions.tracked_majors",
    ]);

    expect(errors.map((e) => e.record_id)).toEqual([
      "tech:08-go-bleve",
      "tech:09-maven-shape",
      "tech:10-maven-guava",
    ]);
    expect(errors[0]).toEqual(
      expect.objectContaining({ reason: expect.stringContaining("HTTP 404") }),
    );
    expect(errors[1]?.reason).toContain("group:artifact");
    expect(errors[2]?.reason).toContain("no draftable fields");

    expect(summary.by_ecosystem.maven).toMatchObject({
      selected: 3,
      succeeded: 1,
      failed: 2,
      drafted_tracked_majors: 1,
      drafted_latest_stable: 1,
    });
    expect(summary.by_ecosystem.go).toMatchObject({ selected: 2, succeeded: 1, failed: 1 });
    expect(summary.by_ecosystem.nuget).toMatchObject({
      selected: 2,
      succeeded: 2,
      drafted_latest_stable: 1,
    });

    // Shape-skip and complete records are never fetched; Go list precedes @latest.
    expect(seen.some((u) => u.includes("not-a-coordinate"))).toBe(false);
    expect(seen.some((u) => u.includes("cowboy"))).toBe(false);
    const listAt = seen.findIndex((u) => u.includes("testify") && u.endsWith("/@v/list"));
    const latestAt = seen.findIndex((u) => u.includes("testify") && u.endsWith("/@latest"));
    expect(listAt).toBeGreaterThanOrEqual(0);
    expect(latestAt).toBeGreaterThan(listAt);
  });

  it("collectDrafts retries a transient fetch failure once", async () => {
    let calls = 0;
    const fetchFn = async () => {
      calls += 1;
      if (calls === 1) throw new Error("This operation was aborted");
      return {
        ok: true,
        status: 200,
        json: async () => rubygemsDoc,
        text: async () => JSON.stringify(rubygemsDoc),
      };
    };
    const records = [
      makeRecord({
        id: "tech:flaky",
        spec: { package_ecosystem: "RubyGems", package_name: "grape" },
      }),
    ];
    const { drafts, errors } = await collectDrafts(records, {
      fetchFn,
      observedAt: OBSERVED_AT,
    });
    expect(calls).toBe(2);
    expect(errors).toEqual([]);
    expect(drafts.map((d) => d.record_id)).toEqual(["tech:flaky"]);
  });

  it("parses CLI args and rejects bad values", () => {
    expect(parseCliArgs([])).toMatchObject({ limit: 200, outDir: "staging/other-tracked" });
    expect(parseCliArgs(["--limit=9999"]).limit).toBe(500);
    expect(parseCliArgs(["--as-of", OBSERVED_AT]).asOf).toBe(OBSERVED_AT);
    expect(() => parseCliArgs(["--limit", "0"])).toThrow("--limit must be a positive integer");
    expect(() => parseCliArgs(["--as-of", "2026-02-30"])).toThrow(
      "--as-of must be a real YYYY-MM-DD calendar date",
    );
    expect(() => parseCliArgs(["--nope"])).toThrow("unknown argument: --nope");
  });
});
