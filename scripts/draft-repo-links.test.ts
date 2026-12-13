import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { describe, expect, it } from "vitest";
import {
  buildDraft,
  canonicalizeUrl,
  collectDrafts,
  deriveRepositoryUrl,
  parseCliArgs,
  selectRecords,
} from "./draft-repo-links";

const OBSERVED_AT = "2026-12-13";

function makeRecord(overrides: Record<string, unknown> = {}): CatalogRecord {
  return {
    id: "tech:example",
    name: "Example",
    external_ids: { github_repo: "example/example" },
    links: { official_site: "https://example.com", documentation: null, repository: null },
    ...overrides,
  } as unknown as CatalogRecord;
}

describe("draft-repo-links", () => {
  it("derives https://github.com/<owner/repo> preserving case", () => {
    expect(deriveRepositoryUrl("example/example")).toBe("https://github.com/example/example");
    expect(deriveRepositoryUrl("Azure/azure-sdk-for-js")).toBe(
      "https://github.com/Azure/azure-sdk-for-js",
    );
    expect(deriveRepositoryUrl("  owner/repo  ")).toBe("https://github.com/owner/repo");
  });

  it("returns null for malformed github_repo values", () => {
    for (const bad of [
      "noslash",
      "a/b/c",
      "https://github.com/a/b",
      "a//b",
      "/repo",
      "owner/",
      "",
      "   ",
      "a b/c",
      "owner/re po",
      "./repo",
      "owner/..",
      "../repo",
    ]) {
      expect(deriveRepositoryUrl(bad), bad).toBeNull();
    }
    expect(deriveRepositoryUrl(null)).toBeNull();
    expect(deriveRepositoryUrl(undefined)).toBeNull();
    expect(deriveRepositoryUrl(42)).toBeNull();
  });

  it("canonicalizes by stripping hash/userinfo, lowercasing scheme/host, trimming slashes and .git", () => {
    expect(canonicalizeUrl("HTTPS://GITHUB.COM/Owner/Repo/#readme")).toBe(
      "https://github.com/Owner/Repo",
    );
    expect(canonicalizeUrl("https://github.com/owner/repo.git/")).toBe(
      "https://github.com/owner/repo",
    );
    expect(canonicalizeUrl("https://user:secret@github.com/owner/repo")).toBe(
      "https://github.com/owner/repo",
    );
    expect(canonicalizeUrl(null)).toBeNull();
    expect(canonicalizeUrl("not-a-url")).toBeNull();
  });

  it("builds a registry-shaped draft with source_url = derived repo URL", () => {
    const draft = buildDraft(makeRecord(), OBSERVED_AT);
    expect(draft).toEqual({
      record_id: "tech:example",
      observed_at: OBSERVED_AT,
      source_url: "https://github.com/example/example",
      fields: {
        "links.repository": {
          before: null,
          draft_after: "https://github.com/example/example",
          evidence_note: "external_ids.github_repo: example/example",
        },
      },
    });
  });

  it("skips records whose derived URL duplicates documentation or official_site (canonical)", () => {
    const docsDupe = makeRecord({
      external_ids: { github_repo: "acornjs/acorn" },
      links: {
        official_site: null,
        documentation: "https://github.com/acornjs/acorn#readme",
        repository: null,
      },
    });
    expect(buildDraft(docsDupe, OBSERVED_AT)).toBeNull();

    const siteDupe = makeRecord({
      external_ids: { github_repo: "owner/repo" },
      links: {
        official_site: "https://GITHUB.com/owner/repo/",
        documentation: null,
        repository: null,
      },
    });
    expect(buildDraft(siteDupe, OBSERVED_AT)).toBeNull();

    const { drafts, summary } = collectDrafts([docsDupe, siteDupe], {
      limit: 20,
      observedAt: OBSERVED_AT,
    });
    expect(drafts).toEqual([]);
    expect(summary.skipped_dupes).toBe(2);
    expect(summary.skipped_malformed).toBe(0);
  });

  it("excludes records that already have links.repository, and malformed github_repo", () => {
    const present = makeRecord({
      links: {
        official_site: "https://example.com",
        documentation: null,
        repository: "https://github.com/example/example",
      },
    });
    const malformed = makeRecord({
      id: "tech:bad",
      external_ids: { github_repo: "not-a-slug" },
    });
    const noGithub = makeRecord({ id: "tech:none", external_ids: {} });
    expect(buildDraft(present, OBSERVED_AT)).toBeNull();
    expect(
      selectRecords([present, malformed, noGithub, makeRecord()], 20).map((r) => r.id),
    ).toEqual(["tech:example"]);

    const { summary } = collectDrafts([present, malformed, noGithub], {
      limit: 20,
      observedAt: OBSERVED_AT,
    });
    expect(summary.selected).toBe(0);
    expect(summary.skipped_malformed).toBe(2);
    expect(summary.skipped_dupes).toBe(0);
  });

  it("selects missing-repo records with valid github_repo, capped by limit", () => {
    const records = [
      makeRecord({ id: "tech:zeta", external_ids: { github_repo: "o/zeta" } }),
      makeRecord({ id: "tech:alpha", external_ids: { github_repo: "o/alpha" } }),
      makeRecord({
        id: "tech:present",
        external_ids: { github_repo: "o/present" },
        links: { official_site: null, documentation: null, repository: "https://github.com/o/x" },
      }),
    ];
    // No popularity: score tie breaks to tier asc, then id asc.
    expect(selectRecords(records, 20).map((r) => r.id)).toEqual(["tech:alpha", "tech:zeta"]);
    expect(selectRecords(records, 1).map((r) => r.id)).toEqual(["tech:alpha"]);
  });

  it("orders by popularity score before tier/id: popular record beats alphabetical-first", () => {
    const records = [
      makeRecord({ id: "tech:aaa", external_ids: { github_repo: "o/aaa" } }),
      makeRecord({ id: "tech:zzz", external_ids: { github_repo: "o/zzz" } }),
    ];
    const popularity = new Map([["tech:zzz", { collections: 3, playbooks: 0, evals: 0 }]]);
    expect(selectRecords(records, 20, popularity).map((r) => r.id)).toEqual([
      "tech:zzz",
      "tech:aaa",
    ]);
    const { drafts } = collectDrafts(records, {
      limit: 20,
      observedAt: OBSERVED_AT,
      popularity,
    });
    expect(drafts.map((d) => d.record_id)).toEqual(["tech:zzz", "tech:aaa"]);
  });

  it("collectDrafts summarises drafted/skipped counts", () => {
    const records = [
      makeRecord(),
      makeRecord({ id: "tech:bad", external_ids: { github_repo: "bad" } }),
      makeRecord({
        id: "tech:dupe",
        external_ids: { github_repo: "o/r" },
        links: { official_site: "https://github.com/o/r", documentation: null, repository: null },
      }),
    ];
    const { drafts, summary } = collectDrafts(records, { limit: 200, observedAt: OBSERVED_AT });
    expect(drafts).toHaveLength(1);
    expect(summary).toEqual({
      observed_at: OBSERVED_AT,
      limit: 200,
      selected: 1,
      drafted: { links_repository: 1 },
      skipped_malformed: 1,
      skipped_dupes: 1,
    });
  });

  it("parses --limit/--out/--as-of with default 200, clamps to 1000, rejects bad values", () => {
    const defaults = parseCliArgs([]);
    expect(defaults.limit).toBe(200);
    expect(defaults.outDir).toBe("staging/repo-links");
    expect(defaults.asOf).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(parseCliArgs(["--limit", "5", "--out=staging/x", "--as-of", OBSERVED_AT])).toEqual({
      limit: 5,
      outDir: "staging/x",
      asOf: OBSERVED_AT,
      help: false,
    });
    expect(parseCliArgs(["--limit=99999"]).limit).toBe(1000);
    expect(() => parseCliArgs(["--limit", "0"])).toThrow("--limit must be a positive integer");
    expect(() => parseCliArgs(["--limit"])).toThrow("--limit requires a value");
    expect(() => parseCliArgs(["--as-of", "2026-02-30"])).toThrow("real YYYY-MM-DD");
    expect(() => parseCliArgs(["--nope"])).toThrow("unknown argument: --nope");
  });
});
