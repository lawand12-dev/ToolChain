import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { describe, expect, it } from "vitest";
import type { FetchFn, RunSummary } from "./draft-pypi-docs";
import {
  buildDraft,
  canonicalizeUrl,
  collectDrafts,
  mergeRun,
  parseCliArgs,
  pypiUrl,
  runExitDecision,
  selectRecords,
} from "./draft-pypi-docs";

const OBSERVED_AT = "2026-12-13";

function makeRecord(overrides: Record<string, unknown> = {}): CatalogRecord {
  return {
    id: "tech:example",
    name: "Example",
    spec: { package_ecosystem: "pypi", package_name: "example" },
    links: { documentation: null },
    ...overrides,
  } as unknown as CatalogRecord;
}

function pypiDoc(info: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    info: {
      name: "example",
      project_urls: { Documentation: "https://example.com/docs" },
      home_page: "https://example.com/home",
      author: "Alice Example",
      author_email: "alice@example.com",
      maintainer: "Alice Example",
      maintainer_email: "alice@example.com",
      ...info,
    },
  };
}

describe("draft-pypi-docs", () => {
  it("uses the package name exactly as stored, only URL-encoded (no PEP 503 normalization)", () => {
    expect(pypiUrl("Django")).toBe("https://pypi.org/pypi/Django/json");
    expect(pypiUrl("My_Package.Name")).toBe("https://pypi.org/pypi/My_Package.Name/json");
    expect(pypiUrl("Foo Bar/Baz")).toBe("https://pypi.org/pypi/Foo%20Bar%2FBaz/json");
  });

  it("canonicalizes by stripping hash, lowercasing scheme/host, and trimming trailing slashes", () => {
    expect(canonicalizeUrl("HTTPS://EXAMPLE.COM/Docs/#section")).toBe("https://example.com/Docs");
    expect(canonicalizeUrl("https://example.com/docs///")).toBe("https://example.com/docs");
    expect(canonicalizeUrl("https://example.com/")).toBe("https://example.com");
    expect(canonicalizeUrl("https://example.com")).toBe("https://example.com");
    expect(canonicalizeUrl(null)).toBeNull();
    expect(canonicalizeUrl("not-a-url")).toBeNull();
  });

  // No popularity map: all fixtures tie at score 0, so the rankTargets
  // tie-break (tier asc, then id asc) keeps id order.
  it("selects case-insensitive PyPI records with a docs/maintainer gap, capped by limit", () => {
    const records = [
      makeRecord({ id: "tech:zeta" }),
      makeRecord({
        id: "tech:complete",
        spec: { package_ecosystem: "PyPI", package_name: "complete" },
        maintainer: { name: "Acme", type: "company" },
        links: { documentation: "https://example.com/docs" },
      }),
      makeRecord({
        id: "tech:alpha",
        spec: { package_ecosystem: "PyPI", package_name: "alpha" },
      }),
      makeRecord({
        id: "tech:npm-thing",
        spec: { package_ecosystem: "npm", package_name: "thing" },
      }),
      makeRecord({
        id: "tech:no-name",
        spec: { package_ecosystem: "pypi", package_name: "  " },
      }),
      makeRecord({
        id: "tech:maintainer-only-gap",
        spec: { package_ecosystem: "pypi", package_name: "maint-gap" },
        links: { documentation: "https://example.com/docs" },
      }),
    ];
    expect(selectRecords(records, 20).map((record) => record.id)).toEqual([
      "tech:alpha",
      "tech:maintainer-only-gap",
      "tech:zeta",
    ]);
    expect(selectRecords(records, 1).map((record) => record.id)).toEqual(["tech:alpha"]);
  });

  it("orders by popularity score before tier/id: popular thin record beats alphabetical-first elite record", () => {
    const records = [
      makeRecord({
        id: "tech:aaa",
        maintainer: { name: "Acme", type: "company", url: "https://acme.example" },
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

  it("drafts documentation from project_urls Documentation and maintainer from author (no url)", () => {
    const draft = buildDraft(makeRecord(), pypiDoc(), OBSERVED_AT);

    expect(draft.record_id).toBe("tech:example");
    expect(draft.package_name).toBe("example");
    expect(draft.observed_at).toBe(OBSERVED_AT);
    expect(draft.source_url).toBe("https://pypi.org/pypi/example/json");
    expect(draft.fields["links.documentation"]).toEqual({
      before: null,
      draft_after: "https://example.com/docs",
      evidence_note: "pypi info.project_urls.Documentation: https://example.com/docs",
    });
    expect(draft.fields["maintainer"]).toEqual({
      before: null,
      draft_after: { name: "Alice Example", type: "unknown" },
      evidence_note: 'pypi info.author: "Alice Example"',
    });
  });

  it("matches project_urls keys case-insensitively in Documentation > docs > home_page priority", () => {
    const lowerDocs = buildDraft(
      makeRecord(),
      pypiDoc({
        project_urls: { documentation: "https://example.com/lower" },
        home_page: "https://example.com/home",
      }),
      OBSERVED_AT,
    );
    expect(lowerDocs.fields["links.documentation"]?.draft_after).toBe("https://example.com/lower");

    const docsKey = buildDraft(
      makeRecord(),
      pypiDoc({
        project_urls: { Docs: "https://example.com/docs-key", Homepage: "https://example.com/h" },
        home_page: "https://example.com/home",
      }),
      OBSERVED_AT,
    );
    expect(docsKey.fields["links.documentation"]?.draft_after).toBe("https://example.com/docs-key");

    const homeOnly = buildDraft(
      makeRecord(),
      pypiDoc({
        project_urls: { Homepage: "https://example.com/h", Source: "https://example.com/src" },
        home_page: "https://example.com/home",
      }),
      OBSERVED_AT,
    );
    expect(homeOnly.fields["links.documentation"]).toEqual({
      before: null,
      draft_after: "https://example.com/home",
      evidence_note: "pypi info.home_page: https://example.com/home",
    });
  });

  it("never drafts an http documentation URL: http-only is omitted, https fallback is used", () => {
    const httpOnly = buildDraft(
      makeRecord(),
      pypiDoc({
        project_urls: { Documentation: "http://example.com/docs" },
        home_page: "http://example.com/home",
      }),
      OBSERVED_AT,
    );
    expect(httpOnly.fields["links.documentation"]).toBeUndefined();

    const httpDocsHttpsHome = buildDraft(
      makeRecord(),
      pypiDoc({
        project_urls: { Documentation: "http://example.com/docs" },
        home_page: "https://example.com/home",
      }),
      OBSERVED_AT,
    );
    expect(httpDocsHttpsHome.fields["links.documentation"]?.draft_after).toBe(
      "https://example.com/home",
    );
  });

  it("strips userinfo credentials from a drafted documentation URL", () => {
    const draft = buildDraft(
      makeRecord(),
      pypiDoc({
        project_urls: { Documentation: "https://user:secret@example.com/docs" },
        home_page: null,
      }),
      OBSERVED_AT,
    );
    expect(draft.fields["links.documentation"]?.draft_after).toBe("https://example.com/docs");
  });

  it("skips documentation whose canonical URL duplicates repository/official_site, counted in skipped_dupes", async () => {
    // Every https candidate canonicalizes to the repository URL once hash
    // is stripped and scheme/host case + trailing slash are normalized.
    const record = makeRecord({
      links: { documentation: null, repository: "https://EXAMPLE.com/Docs/" },
    });
    const draft = buildDraft(
      record,
      pypiDoc({
        project_urls: { Documentation: "https://example.com/Docs#readme" },
        home_page: "https://example.com/Docs/",
      }),
      OBSERVED_AT,
    );
    expect(draft.fields["links.documentation"]).toBeUndefined();

    const fetchFn: FetchFn = async () => ({
      ok: true,
      status: 200,
      json: async () =>
        pypiDoc({
          project_urls: { Documentation: "https://example.com/Docs#readme" },
          home_page: "https://example.com/Docs/",
        }),
    });
    const { summary } = await collectDrafts([record], {
      fetchFn,
      limit: 20,
      observedAt: OBSERVED_AT,
    });
    expect(summary.skipped_dupes).toBe(1);
    expect(summary.drafted.links_documentation).toBe(0);

    // official_site duplicate is guarded the same way.
    const siteDraft = buildDraft(
      makeRecord({ links: { documentation: null, official_site: "https://example.com/home" } }),
      pypiDoc({
        project_urls: { Documentation: "https://example.com/home/" },
        home_page: null,
      }),
      OBSERVED_AT,
    );
    expect(siteDraft.fields["links.documentation"]).toBeUndefined();
  });

  it("tries the next candidate when the first https candidate is a duplicate", () => {
    const draft = buildDraft(
      makeRecord({ links: { documentation: null, repository: "https://github.com/org/repo" } }),
      pypiDoc({
        project_urls: {
          Documentation: "https://github.com/org/repo",
          Docs: "https://example.com/docs",
        },
        home_page: "https://example.com/home",
      }),
      OBSERVED_AT,
    );
    expect(draft.fields["links.documentation"]?.draft_after).toBe("https://example.com/docs");
  });

  it("does not redraft documentation or maintainer that the record already has", () => {
    const draft = buildDraft(
      makeRecord({
        maintainer: { name: "Existing", type: "company" },
        links: { documentation: "https://example.com/existing-docs" },
      }),
      pypiDoc(),
      OBSERVED_AT,
    );
    expect(draft.fields).toEqual({});
  });

  it("drafts maintainer from info.maintainer when author is missing, and omits it when no name exists", () => {
    const fromMaintainer = buildDraft(
      makeRecord(),
      pypiDoc({ author: "  ", maintainer: "Bob Maintainer", author_email: "bob@example.com" }),
      OBSERVED_AT,
    );
    expect(fromMaintainer.fields["maintainer"]).toEqual({
      before: null,
      draft_after: { name: "Bob Maintainer", type: "unknown" },
      evidence_note: 'pypi info.maintainer: "Bob Maintainer"',
    });

    // Email addresses alone never become a maintainer (and never a url).
    const noName = buildDraft(
      makeRecord(),
      pypiDoc({
        author: null,
        maintainer: "",
        author_email: "a@example.com",
        maintainer_email: "m@example.com",
      }),
      OBSERVED_AT,
    );
    expect(noName.fields["maintainer"]).toBeUndefined();
  });

  it("omits every field when the PyPI document sources nothing usable", () => {
    const draft = buildDraft(
      makeRecord(),
      { info: { name: "example", project_urls: null, home_page: null, author: null } },
      OBSERVED_AT,
    );
    expect(draft.fields).toEqual({});
  });

  it("fetches sequentially in ranked order and records failures without aborting", async () => {
    const calls: string[] = [];
    const fetchFn: FetchFn = async (input) => {
      calls.push(input);
      if (input.endsWith("/pkg-b/json")) {
        return { ok: false, status: 404, json: async () => ({}) };
      }
      if (input.endsWith("/pkg-d/json")) {
        throw new Error("network\n  exploded   badly");
      }
      return { ok: true, status: 200, json: async () => pypiDoc() };
    };
    const records = [
      makeRecord({ id: "tech:c", spec: { package_ecosystem: "pypi", package_name: "pkg-c" } }),
      makeRecord({ id: "tech:a", spec: { package_ecosystem: "pypi", package_name: "pkg-a" } }),
      makeRecord({ id: "tech:b", spec: { package_ecosystem: "pypi", package_name: "pkg-b" } }),
      makeRecord({ id: "tech:d", spec: { package_ecosystem: "PyPI", package_name: "pkg-d" } }),
    ];

    const { drafts, errors, summary } = await collectDrafts(records, {
      fetchFn,
      limit: 20,
      observedAt: OBSERVED_AT,
    });

    expect(calls).toEqual([
      "https://pypi.org/pypi/pkg-a/json",
      "https://pypi.org/pypi/pkg-b/json",
      "https://pypi.org/pypi/pkg-c/json",
      "https://pypi.org/pypi/pkg-d/json",
    ]);
    expect(drafts.map((draft) => draft.record_id)).toEqual(["tech:a", "tech:c"]);
    expect(errors).toEqual([
      {
        record_id: "tech:b",
        package_name: "pkg-b",
        source_url: "https://pypi.org/pypi/pkg-b/json",
        reason: "HTTP 404",
      },
      {
        record_id: "tech:d",
        package_name: "pkg-d",
        source_url: "https://pypi.org/pypi/pkg-d/json",
        reason: "network exploded badly",
      },
    ]);
    expect(summary).toEqual({
      observed_at: OBSERVED_AT,
      limit: 20,
      selected: 4,
      succeeded: 2,
      failed: 2,
      drafted: { maintainer: 2, links_documentation: 2 },
      skipped_dupes: 0,
    });
  });

  it("merges a new run into an existing file by record_id, per-field", () => {
    const summary: RunSummary = {
      observed_at: OBSERVED_AT,
      limit: 20,
      selected: 1,
      succeeded: 1,
      failed: 0,
      drafted: { maintainer: 1, links_documentation: 1 },
      skipped_dupes: 0,
    };
    const rich = buildDraft(makeRecord({ id: "tech:a" }), pypiDoc(), OBSERVED_AT);
    const withRich = mergeRun(null, { summary, drafts: [rich], errors: [] });

    const emptyDraft = { ...rich, fields: {} };
    const afterEmpty = mergeRun(withRich, { summary, drafts: [emptyDraft], errors: [] });
    expect(afterEmpty.drafts[0]?.fields).toEqual(rich.fields);

    const partial = buildDraft(
      makeRecord({ id: "tech:a" }),
      pypiDoc({ author: "Carol", project_urls: {}, home_page: null }),
      OBSERVED_AT,
    );
    const afterPartial = mergeRun(withRich, { summary, drafts: [partial], errors: [] });
    expect(afterPartial.drafts[0]?.fields["maintainer"]?.draft_after).toEqual({
      name: "Carol",
      type: "unknown",
    });
    expect(afterPartial.drafts[0]?.fields["links.documentation"]).toEqual(
      rich.fields["links.documentation"],
    );
    expect(afterPartial.source).toBe("PyPI JSON API (pypi.org)");
    expect(afterPartial.generated_by).toBe("scripts/draft-pypi-docs.ts");
  });

  it("incoming error with prior draft keeps draft and drops error; without prior draft error recorded", () => {
    const okSummary: RunSummary = {
      observed_at: OBSERVED_AT,
      limit: 20,
      selected: 1,
      succeeded: 1,
      failed: 0,
      drafted: { maintainer: 1, links_documentation: 1 },
      skipped_dupes: 0,
    };
    const failSummary: RunSummary = {
      ...okSummary,
      succeeded: 0,
      failed: 1,
      drafted: { maintainer: 0, links_documentation: 0 },
    };
    const rich = buildDraft(makeRecord({ id: "tech:a" }), pypiDoc(), OBSERVED_AT);
    const errorA = {
      record_id: "tech:a",
      package_name: "example",
      source_url: "https://pypi.org/pypi/example/json",
      reason: "HTTP 500",
    };
    const errorB = { ...errorA, record_id: "tech:b" };
    const withRich = mergeRun(null, { summary: okSummary, drafts: [rich], errors: [] });

    const afterError = mergeRun(withRich, {
      summary: failSummary,
      drafts: [],
      errors: [errorA, errorB],
    });
    expect(afterError.drafts.map((draft) => draft.record_id)).toEqual(["tech:a"]);
    expect(afterError.errors).toEqual([errorB]);
    expect(afterError.runs).toHaveLength(2);
  });

  it("exit decision is 1 only when all fetches failed, partial warning otherwise", () => {
    expect(runExitDecision({ succeeded: 0, failed: 3 }).exitCode).toBe(1);
    expect(runExitDecision({ succeeded: 2, failed: 1 })).toEqual({
      exitCode: 0,
      partial: true,
      message: expect.stringMatching(/partial/i),
    });
    expect(runExitDecision({ succeeded: 0, failed: 0 }).exitCode).toBe(0);
  });

  it("parses --limit and --out with default 100, clamps to 500, and rejects bad values", () => {
    expect(parseCliArgs([])).toEqual({
      limit: 100,
      outDir: "staging/pypi-docs",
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
