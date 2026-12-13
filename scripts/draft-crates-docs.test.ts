import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { describe, expect, it } from "vitest";
import type { FetchFn, RunSummary } from "./draft-crates-docs";
import {
  buildDraft,
  collectDrafts,
  cratesUrl,
  MAINTAINER_SKIP_NOTE,
  mergeRun,
  parseCliArgs,
  runExitDecision,
  selectRecords,
  USER_AGENT,
} from "./draft-crates-docs";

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

/** crates.io API shape: { crate: { documentation, homepage, repository } }. */
function crateDoc(overrides: Record<string, unknown> = {}): unknown {
  return {
    crate: {
      name: "example",
      documentation: "https://docs.rs/example",
      homepage: "https://example.com/home",
      repository: "https://github.com/example/example",
      ...overrides,
    },
    versions: [],
  };
}

describe("draft-crates-docs", () => {
  it("builds the crates.io API URL for a crate name", () => {
    expect(cratesUrl("wasm-bindgen")).toBe("https://crates.io/api/v1/crates/wasm-bindgen");
    expect(cratesUrl("serde")).toBe("https://crates.io/api/v1/crates/serde");
  });

  // No popularity map: fixtures are thin with score 0, so the rankTargets
  // tie-break (tier asc, then id asc) keeps id order. Ecosystem spellings in
  // the real catalog are "crates.io", "Cargo", and "cargo" — all selected;
  // records with documentation already set, a non-crates ecosystem, or no
  // package_name are excluded.
  it("selects crates records missing documentation across ecosystem spellings, capped by limit", () => {
    const records = [
      makeRecord({ id: "tech:zeta" }),
      makeRecord({
        id: "tech:complete",
        links: { documentation: "https://docs.rs/example" },
      }),
      makeRecord({
        id: "tech:alpha",
        spec: { package_ecosystem: "Cargo", package_name: "alpha" },
      }),
      makeRecord({
        id: "tech:beta",
        spec: { package_ecosystem: "cargo", package_name: "beta" },
      }),
      makeRecord({
        id: "tech:npm-thing",
        spec: { package_ecosystem: "npm", package_name: "thing" },
      }),
      makeRecord({
        id: "tech:no-name",
        spec: { package_ecosystem: "crates.io", package_name: null },
      }),
    ];
    expect(selectRecords(records, 50).map((record) => record.id)).toEqual([
      "tech:alpha",
      "tech:beta",
      "tech:zeta",
    ]);
    expect(selectRecords(records, 1).map((record) => record.id)).toEqual(["tech:alpha"]);
  });

  it("orders by popularity score before tier/id: popular record beats alphabetical-first", () => {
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
    expect(selectRecords(records, 50, popularity).map((r) => r.id)).toEqual([
      "tech:zzz",
      "tech:aaa",
    ]);
    expect(selectRecords(records, 1, popularity).map((r) => r.id)).toEqual(["tech:zzz"]);
  });

  it("drafts links.documentation from crate.documentation (docs.rs)", () => {
    const draft = buildDraft(makeRecord(), crateDoc(), OBSERVED_AT);

    expect(draft.record_id).toBe("tech:example");
    expect(draft.package_name).toBe("example");
    expect(draft.observed_at).toBe(OBSERVED_AT);
    expect(draft.source_url).toBe("https://crates.io/api/v1/crates/example");
    expect(draft.fields["links.documentation"]).toEqual({
      before: null,
      draft_after: "https://docs.rs/example",
      evidence_note: "crates.io crate.documentation: https://docs.rs/example",
    });
    expect(draft.fields).not.toHaveProperty("maintainer");
  });

  it("falls back to crate.homepage when documentation is absent and homepage is not a repository duplicate", () => {
    const draft = buildDraft(
      makeRecord({
        links: {
          documentation: null,
          repository: "https://github.com/example/example",
          official_site: null,
        },
      }),
      crateDoc({ documentation: null, homepage: "https://example.com/guide/" }),
      OBSERVED_AT,
    );
    expect(draft.fields["links.documentation"]).toEqual({
      before: null,
      draft_after: "https://example.com/guide/",
      evidence_note: "crates.io crate.homepage: https://example.com/guide/",
    });
  });

  it("skips homepage when it canonicalizes to the record repository (trailing slash/query variants)", () => {
    const draft = buildDraft(
      makeRecord({
        links: {
          documentation: null,
          repository: "https://github.com/example/example",
          official_site: null,
        },
      }),
      crateDoc({
        documentation: null,
        homepage: "https://github.com/example/example/",
        repository: "https://github.com/example/example",
      }),
      OBSERVED_AT,
    );
    expect(draft.fields).toEqual({});
  });

  it("skips homepage when it equals the crate repository even if the record has no repository link", () => {
    const draft = buildDraft(
      makeRecord({ links: { documentation: null } }),
      crateDoc({
        documentation: null,
        homepage: "https://github.com/example/example",
        repository: "https://github.com/example/example/",
      }),
      OBSERVED_AT,
    );
    expect(draft.fields).toEqual({});
  });

  it("skips a documentation URL that duplicates official_site, then falls back to homepage", () => {
    const draft = buildDraft(
      makeRecord({
        links: {
          documentation: null,
          repository: null,
          official_site: "https://example.com",
        },
      }),
      crateDoc({
        documentation: "https://example.com/",
        homepage: "https://example.com/guide",
      }),
      OBSERVED_AT,
    );
    expect(draft.fields["links.documentation"]?.draft_after).toBe("https://example.com/guide");
  });

  it("never drafts http:// URLs: http documentation is skipped for an https homepage, http-only yields no field", () => {
    const fallback = buildDraft(
      makeRecord(),
      crateDoc({ documentation: "http://docs.rs/example", homepage: "https://example.com/home" }),
      OBSERVED_AT,
    );
    expect(fallback.fields["links.documentation"]?.draft_after).toBe("https://example.com/home");

    const httpOnly = buildDraft(
      makeRecord(),
      crateDoc({ documentation: "http://docs.rs/example", homepage: "http://example.com" }),
      OBSERVED_AT,
    );
    expect(httpOnly.fields).toEqual({});
  });

  it("strips userinfo credentials from registry-supplied URLs", () => {
    const draft = buildDraft(
      makeRecord(),
      crateDoc({ documentation: "https://user:secret@docs.rs/example" }),
      OBSERVED_AT,
    );
    expect(draft.fields["links.documentation"]?.draft_after).toBe("https://docs.rs/example");
  });

  it("omits the field when the crate document sources no usable URL", () => {
    const draft = buildDraft(
      makeRecord(),
      crateDoc({ documentation: null, homepage: "not-a-url" }),
      OBSERVED_AT,
    );
    expect(draft.fields).toEqual({});
  });

  it("fetches sequentially in ranked order with crates.io User-Agent + timeout signal; 404 records an error without aborting", async () => {
    const calls: string[] = [];
    const inits: { headers?: Record<string, string>; signal?: AbortSignal }[] = [];
    const fetchFn: FetchFn = async (input, init) => {
      calls.push(input);
      inits.push(init ?? {});
      if (input.endsWith("/gone-crate")) {
        return { ok: false, status: 404, json: async () => ({}) };
      }
      return { ok: true, status: 200, json: async () => crateDoc() };
    };
    const records = [
      makeRecord({
        id: "tech:c",
        spec: { package_ecosystem: "crates.io", package_name: "pkg-c" },
      }),
      makeRecord({
        id: "tech:a",
        spec: { package_ecosystem: "Cargo", package_name: "pkg-a" },
      }),
      makeRecord({
        id: "tech:b",
        spec: { package_ecosystem: "cargo", package_name: "gone-crate" },
      }),
    ];

    const { drafts, errors, summary } = await collectDrafts(records, {
      fetchFn,
      limit: 50,
      observedAt: OBSERVED_AT,
    });

    expect(calls).toEqual([
      "https://crates.io/api/v1/crates/pkg-a",
      "https://crates.io/api/v1/crates/gone-crate",
      "https://crates.io/api/v1/crates/pkg-c",
    ]);
    for (const init of inits) {
      expect(init.headers?.["User-Agent"]).toBe(USER_AGENT);
      expect(init.headers?.["User-Agent"]).toBe("toolchain-catalog-backfill (contact: user)");
      expect(init.signal).toBeInstanceOf(AbortSignal);
    }
    expect(drafts.map((draft) => draft.record_id)).toEqual(["tech:a", "tech:c"]);
    expect(errors).toEqual([
      {
        record_id: "tech:b",
        package_name: "gone-crate",
        source_url: "https://crates.io/api/v1/crates/gone-crate",
        reason: "HTTP 404",
      },
    ]);
    expect(summary).toEqual({
      observed_at: OBSERVED_AT,
      limit: 50,
      selected: 3,
      succeeded: 2,
      failed: 1,
      drafted: { links_documentation: 2 },
    });
  });

  it("merges a new run into an existing file by record_id and notes the maintainer skip in _meta", () => {
    const summary: RunSummary = {
      observed_at: OBSERVED_AT,
      limit: 50,
      selected: 1,
      succeeded: 1,
      failed: 0,
      drafted: { links_documentation: 1 },
    };
    const existing = mergeRun(null, {
      summary,
      drafts: [buildDraft(makeRecord({ id: "tech:a" }), crateDoc(), OBSERVED_AT)],
      errors: [
        {
          record_id: "tech:b",
          package_name: "example",
          source_url: "https://crates.io/api/v1/crates/example",
          reason: "HTTP 500",
        },
      ],
    });
    expect(existing._meta.notes).toEqual([MAINTAINER_SKIP_NOTE]);
    expect(existing._meta.notes[0]).toMatch(/maintainer skipped in v1/i);

    const updated = mergeRun(existing, {
      summary,
      drafts: [buildDraft(makeRecord({ id: "tech:b" }), crateDoc(), OBSERVED_AT)],
      errors: [],
    });

    expect(updated.drafts.map((draft) => draft.record_id)).toEqual(["tech:a", "tech:b"]);
    expect(updated.errors).toEqual([]);
    expect(updated.runs).toHaveLength(2);
    expect(updated.summary).toEqual(summary);
    expect(updated._meta.notes).toEqual([MAINTAINER_SKIP_NOTE]);
  });

  it("exit decision is 1 only when all fetches failed, partial warning otherwise", () => {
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

  it("parses --limit and --out, defaults to 50, clamps at 500, and rejects bad values", () => {
    expect(parseCliArgs([])).toEqual({
      limit: 50,
      outDir: "staging/crates-docs",
      help: false,
    });
    expect(parseCliArgs(["--limit", "5", "--out=staging/x"])).toEqual({
      limit: 5,
      outDir: "staging/x",
      help: false,
    });
    expect(parseCliArgs(["--limit=9999"]).limit).toBe(500);
    expect(() => parseCliArgs(["--limit", "0"])).toThrow("--limit must be a positive integer");
    expect(() => parseCliArgs(["--limit"])).toThrow("--limit requires a value");
    expect(() => parseCliArgs(["--nope"])).toThrow("unknown argument: --nope");
  });
});
