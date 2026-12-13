import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { describe, expect, it } from "vitest";
import type { FetchFn, RunSummary } from "./draft-registry-backfill";
import {
  buildDraft,
  collectDrafts,
  deriveTrackedMajors,
  mergeRun,
  parseCliArgs,
  registryUrl,
  runExitDecision,
  selectRecords,
} from "./draft-registry-backfill";

const OBSERVED_AT = "2026-12-13";

function makeRecord(overrides: Record<string, unknown> = {}): CatalogRecord {
  return {
    id: "tech:example",
    name: "Example",
    spec: { package_ecosystem: "npm", package_name: "example" },
    license: { spdx: null, status: "unknown", evidence_ids: [] },
    links: { documentation: null },
    versions: { scheme: "semver", latest_stable: null, tracked_majors: [] },
    ...overrides,
  } as unknown as CatalogRecord;
}

const fullDoc = {
  license: "MIT",
  maintainers: [
    { name: "alice", email: "alice@example.com", profile: "https://example.com/alice" },
  ],
  homepage: "https://example.com/docs",
  "dist-tags": { latest: "2.3.1" },
  time: {
    created: "2020-01-01T00:00:00.000Z",
    modified: "2022-06-01T00:00:00.000Z",
    "2.0.0": "2021-01-15T10:00:00.000Z",
    "1.0.0": "2020-01-01T09:00:00.000Z",
    "2.3.1": "2022-01-20T10:00:00.000Z",
    "1.2.0": "2020-06-01T10:00:00.000Z",
    "3.0.0-beta.1": "2022-07-01T10:00:00.000Z",
  },
};

describe("draft-registry-backfill", () => {
  it("encodes scoped package names in the registry URL", () => {
    expect(registryUrl("@adonisjs/auth")).toBe("https://registry.npmjs.org/%40adonisjs%2Fauth");
    expect(registryUrl("acorn")).toBe("https://registry.npmjs.org/acorn");
  });

  // No popularity map: both fixtures are thin with score 0, so the
  // rankTargets tie-break (tier asc, then id asc) keeps id order.
  it("selects npm records with a gap, capped by limit (id tie-break at equal popularity)", () => {
    const records = [
      makeRecord({ id: "tech:zeta" }),
      makeRecord({
        id: "tech:complete",
        maintainer: { name: "Acme", type: "company", url: "https://acme.example" },
        license: { spdx: "MIT", status: "verified", evidence_ids: [] },
        links: { documentation: "https://example.com/docs" },
      }),
      makeRecord({ id: "tech:alpha" }),
      makeRecord({
        id: "tech:pypi-thing",
        spec: { package_ecosystem: "pypi", package_name: "thing" },
      }),
    ];
    expect(selectRecords(records, 20).map((record) => record.id)).toEqual([
      "tech:alpha",
      "tech:zeta",
    ]);
    expect(selectRecords(records, 1).map((record) => record.id)).toEqual(["tech:alpha"]);
  });

  it("orders by popularity score before tier/id: popular thin record beats alphabetical-first elite record", () => {
    // tech:aaa is otherwise elite (only links.documentation missing, so it
    // still has a backfill gap) and sorts first by id, but has score 0.
    // tech:zzz is thin yet popular (3 collections => score 9), so
    // rankTargets score-primary ordering puts it first.
    const records = [
      makeRecord({
        id: "tech:aaa",
        maintainer: { name: "Acme", type: "company", url: "https://acme.example" },
        license: { spdx: "MIT", status: "verified", evidence_ids: [] },
        links: { documentation: null, repository: "https://example.com/repo" },
        versions: {
          scheme: "semver",
          latest_stable: "1.0.0",
          tracked_majors: [
            { major: "1", status: "current", released_at: "2020-01-01", latest_version: "1.0.0" },
          ],
        },
        pricing: { model: "free", tiers: [] },
        relationships: [{ id: "a" }, { id: "b" }, { id: "c" }],
        fit: { use_when: ["x"], avoid_when: ["y"], tradeoffs: ["z"] },
        evidence: [
          { source_tier: "tier1_official_primary" },
          { source_tier: "tier1_official_primary" },
          { source_tier: "tier1_official_primary" },
        ],
      }),
      makeRecord({ id: "tech:zzz" }),
    ];
    const popularity = new Map([["tech:zzz", { collections: 3, playbooks: 0, evals: 0 }]]);
    expect(selectRecords(records, 20, popularity).map((r) => r.id)).toEqual([
      "tech:zzz",
      "tech:aaa",
    ]);
    expect(selectRecords(records, 1, popularity).map((r) => r.id)).toEqual(["tech:zzz"]);
  });

  it("derives license, maintainer, documentation, tracked majors, and latest_stable drafts", () => {
    const draft = buildDraft(makeRecord(), fullDoc, OBSERVED_AT);

    expect(draft.record_id).toBe("tech:example");
    expect(draft.package_name).toBe("example");
    expect(draft.observed_at).toBe(OBSERVED_AT);
    expect(draft.source_url).toBe("https://registry.npmjs.org/example");
    expect(draft.fields["license.spdx"]).toEqual({
      before: null,
      draft_after: "MIT",
      evidence_note: 'npm registry license field: "MIT"',
    });
    expect(draft.fields["maintainer"]).toEqual({
      before: null,
      draft_after: { name: "alice", type: "unknown", url: "https://example.com/alice" },
      evidence_note: 'npm registry maintainers[0].name: "alice"',
    });
    expect(draft.fields["links.documentation"]).toEqual({
      before: null,
      draft_after: "https://example.com/docs",
      evidence_note: "npm registry homepage: https://example.com/docs",
    });
    expect(draft.fields["versions.tracked_majors"]).toEqual({
      before: [],
      draft_after: [
        {
          major: "1",
          status: "unknown",
          released_at: "2020-01-01",
          latest_version: "1.2.0",
        },
        {
          major: "2",
          status: "current",
          released_at: "2021-01-15",
          latest_version: "2.3.1",
        },
      ],
      evidence_note:
        'npm registry time map: 2 stable major(s) intersected with versions pool when present; earliest release date and highest stable semver per major; "current" only for the stable dist-tags.latest major (all "unknown" when dist-tags.latest is not a stable published version)',
    });
    expect(draft.fields["versions.latest_stable"]).toEqual({
      before: null,
      draft_after: "2.3.1",
      evidence_note: 'npm registry dist-tags.latest: "2.3.1"',
    });
  });

  it("omits every draft key that the registry document does not source", () => {
    const draft = buildDraft(
      makeRecord(),
      {
        license: { type: "MIT" },
        maintainers: [],
        homepage: "not-a-url",
        time: { created: "2020-01-01T00:00:00.000Z", "1.0.0-beta.1": "2020-01-01T00:00:00.000Z" },
      },
      OBSERVED_AT,
    );
    expect(draft.fields).toEqual({});
  });

  it("falls back to the latest version object for license, maintainer, and homepage", () => {
    const draft = buildDraft(
      makeRecord(),
      {
        "dist-tags": { latest: "1.4.0" },
        versions: {
          "1.4.0": {
            license: "Apache-2.0",
            maintainers: [{ name: "bob", email: "bob@example.com" }],
            homepage: "https://bob.example/docs",
          },
        },
        time: { "1.4.0": "2023-03-01T00:00:00.000Z" },
      },
      OBSERVED_AT,
    );
    expect(draft.fields["license.spdx"]?.draft_after).toBe("Apache-2.0");
    expect(draft.fields["maintainer"]?.draft_after).toEqual({
      name: "bob",
      type: "unknown",
    });
    expect(draft.fields["links.documentation"]?.draft_after).toBe("https://bob.example/docs");
    expect(draft.fields["versions.tracked_majors"]?.draft_after).toEqual([
      { major: "1", status: "current", released_at: "2023-03-01", latest_version: "1.4.0" },
    ]);
  });

  it("fetches sequentially in id order and records failures without aborting", async () => {
    const calls: string[] = [];
    const fetchFn: FetchFn = async (input) => {
      calls.push(input);
      if (input.endsWith("/pkg-b")) {
        return { ok: false, status: 404, json: async () => ({}) };
      }
      return { ok: true, status: 200, json: async () => fullDoc };
    };
    const records = [
      makeRecord({ id: "tech:c", spec: { package_ecosystem: "npm", package_name: "pkg-c" } }),
      makeRecord({ id: "tech:a", spec: { package_ecosystem: "npm", package_name: "pkg-a" } }),
      makeRecord({ id: "tech:b", spec: { package_ecosystem: "npm", package_name: "pkg-b" } }),
    ];

    const { drafts, errors, summary } = await collectDrafts(records, {
      fetchFn,
      limit: 20,
      observedAt: OBSERVED_AT,
    });

    expect(calls).toEqual([
      "https://registry.npmjs.org/pkg-a",
      "https://registry.npmjs.org/pkg-b",
      "https://registry.npmjs.org/pkg-c",
    ]);
    expect(drafts.map((draft) => draft.record_id)).toEqual(["tech:a", "tech:c"]);
    expect(errors).toEqual([
      {
        record_id: "tech:b",
        package_name: "pkg-b",
        source_url: "https://registry.npmjs.org/pkg-b",
        reason: "HTTP 404",
      },
    ]);
    expect(summary).toEqual({
      observed_at: OBSERVED_AT,
      limit: 20,
      selected: 3,
      succeeded: 2,
      failed: 1,
      drafted: {
        license_spdx: 2,
        maintainer: 2,
        links_documentation: 2,
        versions_tracked_majors: 2,
        versions_latest_stable: 2,
      },
    });
  });

  it("merges a new run into an existing file by record_id", () => {
    const summary: RunSummary = {
      observed_at: OBSERVED_AT,
      limit: 20,
      selected: 1,
      succeeded: 1,
      failed: 0,
      drafted: {
        license_spdx: 1,
        maintainer: 0,
        links_documentation: 0,
        versions_tracked_majors: 0,
        versions_latest_stable: 0,
      },
    };
    const existing = mergeRun(null, {
      summary,
      drafts: [buildDraft(makeRecord({ id: "tech:a" }), fullDoc, OBSERVED_AT)],
      errors: [
        {
          record_id: "tech:b",
          package_name: "example",
          source_url: "https://registry.npmjs.org/example",
          reason: "HTTP 500",
        },
      ],
    });
    const updated = mergeRun(existing, {
      summary,
      drafts: [buildDraft(makeRecord({ id: "tech:b" }), fullDoc, OBSERVED_AT)],
      errors: [],
    });

    expect(updated.drafts.map((draft) => draft.record_id)).toEqual(["tech:a", "tech:b"]);
    expect(updated.errors).toEqual([]);
    expect(updated.runs).toHaveLength(2);
    expect(updated.summary).toEqual(summary);
  });

  it("M1: uses max semver per major, not last-by-date backport, for latest_version", () => {
    const draft = buildDraft(
      makeRecord(),
      {
        "dist-tags": { latest: "1.2.0" },
        versions: { "1.0.0": {}, "1.2.0": {}, "1.1.5": {} },
        time: {
          "1.0.0": "2020-01-01T00:00:00.000Z",
          "1.2.0": "2020-06-01T00:00:00.000Z",
          "1.1.5": "2021-01-01T00:00:00.000Z",
        },
      },
      OBSERVED_AT,
    );
    expect(draft.fields["versions.tracked_majors"]?.draft_after).toEqual([
      { major: "1", status: "current", released_at: "2020-01-01", latest_version: "1.2.0" },
    ]);
    // Direct legacy call (no versions/dist-tags args) agrees on max semver.
    expect(
      deriveTrackedMajors({
        "1.0.0": "2020-01-01T00:00:00.000Z",
        "1.2.0": "2020-06-01T00:00:00.000Z",
        "1.1.5": "2021-01-01T00:00:00.000Z",
      })[0]?.latest_version,
    ).toBe("1.2.0");
  });

  it("M1: excludes time-only/unpublished majors and does not mark them current", () => {
    const draft = buildDraft(
      makeRecord(),
      {
        "dist-tags": { latest: "2.0.0" },
        versions: { "1.0.0": {}, "2.0.0": {} },
        time: {
          "1.0.0": "2020-01-01T00:00:00.000Z",
          "2.0.0": "2021-01-01T00:00:00.000Z",
          "9.0.0": "2023-01-01T00:00:00.000Z",
        },
      },
      OBSERVED_AT,
    );
    expect(draft.fields["versions.tracked_majors"]?.draft_after).toEqual([
      { major: "1", status: "unknown", released_at: "2020-01-01", latest_version: "1.0.0" },
      { major: "2", status: "current", released_at: "2021-01-01", latest_version: "2.0.0" },
    ]);
  });

  it("M1: prerelease dist-tags.latest is not latest_stable; highest stable drafted with review note", () => {
    const draft = buildDraft(
      makeRecord(),
      {
        "dist-tags": { latest: "3.0.0-beta.1" },
        versions: { "2.0.0": {}, "2.3.1": {}, "3.0.0-beta.1": {} },
        time: {
          "2.0.0": "2021-01-01T00:00:00.000Z",
          "2.3.1": "2022-01-01T00:00:00.000Z",
          "3.0.0-beta.1": "2022-07-01T00:00:00.000Z",
        },
      },
      OBSERVED_AT,
    );
    expect(draft.fields["versions.latest_stable"]?.draft_after).toBe("2.3.1");
    expect(draft.fields["versions.latest_stable"]?.evidence_note).toContain("3.0.0-beta.1");
    expect(draft.fields["versions.latest_stable"]?.evidence_note).toContain("review");
    expect(draft.fields["versions.tracked_majors"]?.draft_after).toEqual([
      { major: "2", status: "unknown", released_at: "2021-01-01", latest_version: "2.3.1" },
    ]);
  });

  it("M3: invalid top-level license/homepage fall back to latest version object", () => {
    const draft = buildDraft(
      makeRecord(),
      {
        license: { type: "MIT" },
        homepage: "not-a-url",
        "dist-tags": { latest: "1.4.0" },
        versions: {
          "1.4.0": { license: "MIT", homepage: "https://example.com/version-docs" },
        },
        time: { "1.4.0": "2023-03-01T00:00:00.000Z" },
      },
      OBSERVED_AT,
    );
    expect(draft.fields["license.spdx"]?.draft_after).toBe("MIT");
    expect(draft.fields["links.documentation"]?.draft_after).toBe(
      "https://example.com/version-docs",
    );
  });

  it("M2: per-field merge preserves omitted fields and empty draft does not replace rich draft", () => {
    const summary: RunSummary = {
      observed_at: OBSERVED_AT,
      limit: 20,
      selected: 1,
      succeeded: 1,
      failed: 0,
      drafted: {
        license_spdx: 1,
        maintainer: 0,
        links_documentation: 0,
        versions_tracked_majors: 0,
        versions_latest_stable: 0,
      },
    };
    const rich = buildDraft(makeRecord({ id: "tech:a" }), fullDoc, OBSERVED_AT);
    const withRich = mergeRun(null, { summary, drafts: [rich], errors: [] });

    const emptyDraft = { ...rich, fields: {} };
    const afterEmpty = mergeRun(withRich, { summary, drafts: [emptyDraft], errors: [] });
    expect(afterEmpty.drafts[0]?.fields).toEqual(rich.fields);

    const partial = buildDraft(
      makeRecord({ id: "tech:a" }),
      { license: "Apache-2.0" },
      OBSERVED_AT,
    );
    const afterPartial = mergeRun(withRich, { summary, drafts: [partial], errors: [] });
    expect(afterPartial.drafts[0]?.fields["license.spdx"]?.draft_after).toBe("Apache-2.0");
    expect(afterPartial.drafts[0]?.fields["maintainer"]).toEqual(rich.fields["maintainer"]);
    expect(afterPartial.drafts[0]?.fields["links.documentation"]).toEqual(
      rich.fields["links.documentation"],
    );
  });

  it("M2: incoming error with prior draft keeps draft and drops error (run history kept); without prior draft error recorded", () => {
    const okSummary: RunSummary = {
      observed_at: OBSERVED_AT,
      limit: 20,
      selected: 1,
      succeeded: 1,
      failed: 0,
      drafted: {
        license_spdx: 1,
        maintainer: 1,
        links_documentation: 1,
        versions_tracked_majors: 1,
        versions_latest_stable: 1,
      },
    };
    const failSummary: RunSummary = {
      ...okSummary,
      succeeded: 0,
      failed: 1,
      drafted: {
        license_spdx: 0,
        maintainer: 0,
        links_documentation: 0,
        versions_tracked_majors: 0,
        versions_latest_stable: 0,
      },
    };
    const rich = buildDraft(makeRecord({ id: "tech:a" }), fullDoc, OBSERVED_AT);
    const errorA = {
      record_id: "tech:a",
      package_name: "example",
      source_url: "https://registry.npmjs.org/example",
      reason: "HTTP 500",
    };
    const errorB = { ...errorA, record_id: "tech:b" };
    const withRich = mergeRun(null, { summary: okSummary, drafts: [rich], errors: [] });

    const afterError = mergeRun(withRich, {
      summary: failSummary,
      drafts: [],
      errors: [errorA, errorB],
    });
    // tech:a: prior draft kept, incoming error dropped (mutually exclusive).
    expect(afterError.drafts.map((draft) => draft.record_id)).toEqual(["tech:a"]);
    expect(afterError.drafts[0]?.fields).toEqual(rich.fields);
    // tech:b: no prior draft, error recorded.
    expect(afterError.errors).toEqual([errorB]);
    // Failed run still recorded in history.
    expect(afterError.runs).toHaveLength(2);
    expect(afterError.runs[1]?.failed).toBe(1);
  });

  it("M9: exit decision is 1 only when all fetches failed, partial warning otherwise", () => {
    expect(runExitDecision({ succeeded: 0, failed: 3 })).toEqual({
      exitCode: 1,
      partial: false,
      message: expect.stringMatching(/all .* failed/i),
    });
    expect(runExitDecision({ succeeded: 2, failed: 1 })).toEqual({
      exitCode: 0,
      partial: true,
      message: expect.stringMatching(/partial/i),
    });
    expect(runExitDecision({ succeeded: 2, failed: 0 })).toEqual({
      exitCode: 0,
      partial: false,
      message: null,
    });
    expect(runExitDecision({ succeeded: 0, failed: 0 })).toEqual({
      exitCode: 0,
      partial: false,
      message: null,
    });
  });

  it("parses --limit and --out, clamps the limit, and rejects bad values", () => {
    expect(parseCliArgs([])).toEqual({
      limit: 20,
      outDir: "staging/registry-backfill",
      help: false,
      gaps: ["maintainer", "license", "documentation"],
    });
    expect(parseCliArgs(["--limit", "5", "--out=staging/x"])).toEqual({
      limit: 5,
      outDir: "staging/x",
      help: false,
      gaps: ["maintainer", "license", "documentation"],
    });
    expect(parseCliArgs(["--limit=9999"]).limit).toBe(500);
    expect(() => parseCliArgs(["--limit", "0"])).toThrow("--limit must be a positive integer");
    expect(() => parseCliArgs(["--limit"])).toThrow("--limit requires a value");
    expect(() => parseCliArgs(["--nope"])).toThrow("unknown argument: --nope");
  });

  it("parses --gaps subsets, dedupes, and rejects unknown gaps", () => {
    expect(parseCliArgs(["--gaps", "maintainer,license"]).gaps).toEqual(["maintainer", "license"]);
    expect(parseCliArgs(["--gaps=license,license"]).gaps).toEqual(["license"]);
    expect(() => parseCliArgs(["--gaps", "bogus"])).toThrow("unknown --gaps value: bogus");
    expect(() => parseCliArgs(["--gaps"])).toThrow("--gaps requires a value");
  });

  it("selectRecords with a gaps subset skips records missing only other gaps", () => {
    const records = [
      makeRecord({
        id: "tech:docs-only",
        maintainer: { name: "Acme", type: "company", url: "https://acme.example" },
        license: { spdx: "MIT", status: "verified", evidence_ids: [] },
        links: { documentation: null },
      }),
      makeRecord({
        id: "tech:no-license",
        maintainer: { name: "Acme", type: "company", url: "https://acme.example" },
        license: { spdx: null, status: "unknown", evidence_ids: [] },
        links: { documentation: "https://example.com/docs" },
      }),
    ];
    expect(selectRecords(records, 20).map((r) => r.id)).toEqual([
      "tech:docs-only",
      "tech:no-license",
    ]);
    expect(
      selectRecords(records, 20, new Map(), ["maintainer", "license"]).map((r) => r.id),
    ).toEqual(["tech:no-license"]);
    expect(selectRecords(records, 20, new Map(), ["documentation"]).map((r) => r.id)).toEqual([
      "tech:docs-only",
    ]);
  });
});
