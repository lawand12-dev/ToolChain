import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { describe, expect, it } from "vitest";
import {
  buildDraft,
  canonicalizeUrl,
  collectDrafts,
  githubSlug,
  hasDocsGap,
  parseCliArgs,
  selectRecords,
} from "./draft-github-homepage-docs";

const OBSERVED_AT = "2026-12-13";

function makeRecord(overrides: Record<string, unknown> = {}): CatalogRecord {
  return {
    id: "tech:example",
    name: "Example",
    license: { spdx: null, status: "unknown", evidence_ids: [] },
    links: {
      repository: "https://github.com/acme/example",
      documentation: null,
      official_site: "https://example.com/home",
    },
    ...overrides,
  } as unknown as CatalogRecord;
}

// The GitHub API exposes the homepage as `homepage` (not `homepage_url`).
const repoDoc = {
  html_url: "https://github.com/acme/example",
  homepage: "https://example.com/docs",
};

function fakeResponse(status: number, body: unknown, headers?: Record<string, string>) {
  return {
    ok: status >= 200 && status < 300,
    status,
    headers: { get: (name: string) => headers?.[name.toLowerCase()] ?? null },
    json: async () => body,
  };
}

describe("draft-github-homepage-docs", () => {
  it("derives slugs from repository URLs and external github_repo", () => {
    expect(githubSlug(makeRecord())).toBe("acme/example");
    expect(
      githubSlug(
        makeRecord({
          links: { repository: "https://github.com/acme/example.git" },
        }),
      ),
    ).toBe("acme/example");
    expect(
      githubSlug(
        makeRecord({
          links: { repository: "https://example.com/acme/example" },
          external_ids: { github_repo: "acme/example" },
        }),
      ),
    ).toBe("acme/example");
    expect(githubSlug(makeRecord({ links: { repository: null } }))).toBeNull();
    expect(
      githubSlug(
        makeRecord({
          links: { repository: null },
          external_ids: { github_repo: "not-a-slug" },
        }),
      ),
    ).toBeNull();
  });

  it("canonicalizes by stripping userinfo/hash/trailing slash/.git and lowercasing scheme+host", () => {
    expect(canonicalizeUrl("HTTPS://User:pass@EXAMPLE.com/Docs.git/#readme")).toBe(
      "https://example.com/Docs",
    );
    expect(canonicalizeUrl("https://example.com/docs/")).toBe("https://example.com/docs");
    expect(canonicalizeUrl("https://example.com")).toBe("https://example.com");
    expect(canonicalizeUrl("not a url")).toBeNull();
    expect(canonicalizeUrl(null)).toBeNull();
  });

  it("drafts links.documentation from an https homepage", () => {
    const draft = buildDraft(makeRecord(), repoDoc, OBSERVED_AT);
    expect(draft?.source_url).toBe("https://github.com/acme/example");
    expect(draft?.fields["links.documentation"]).toEqual({
      before: null,
      draft_after: "https://example.com/docs",
      evidence_note: 'GitHub repository homepage_url for acme/example: "https://example.com/docs"',
    });

    // `homepage_url` is accepted as a fallback when `homepage` is absent.
    const fallback = buildDraft(
      makeRecord(),
      { html_url: repoDoc.html_url, homepage_url: "https://example.com/docs" },
      OBSERVED_AT,
    );
    expect(fallback?.fields["links.documentation"]?.draft_after).toBe("https://example.com/docs");
  });

  it("skips a homepage that canonicalizes to official_site, counted in skipped_dupes", async () => {
    const record = makeRecord({
      links: {
        repository: "https://github.com/acme/example",
        documentation: null,
        official_site: "https://EXAMPLE.com/Home/",
      },
    });
    const dupeDoc = { ...repoDoc, homepage: "https://example.com/Home#readme" };
    expect(buildDraft(record, dupeDoc, OBSERVED_AT)).toBeNull();

    // Repository duplicate is guarded the same way.
    expect(
      buildDraft(
        makeRecord(),
        { ...repoDoc, homepage: "https://github.com/acme/example" },
        OBSERVED_AT,
      ),
    ).toBeNull();

    const fetchFn = async () => fakeResponse(200, dupeDoc);
    const { drafts, errors, summary } = await collectDrafts([record], {
      fetchFn,
      observedAt: OBSERVED_AT,
    });
    expect(drafts).toEqual([]);
    expect(errors).toEqual([]);
    expect(summary.skipped_dupes).toBe(1);
    expect(summary.drafted.links_documentation).toBe(0);
    expect(summary.failed).toBe(0);
  });

  it("rejects http homepages instead of drafting them", async () => {
    const record = makeRecord();
    const httpDoc = { ...repoDoc, homepage: "http://example.com/docs" };
    expect(buildDraft(record, httpDoc, OBSERVED_AT)).toBeNull();

    const fetchFn = async () => fakeResponse(200, httpDoc);
    const { drafts, errors, summary } = await collectDrafts([record], {
      fetchFn,
      observedAt: OBSERVED_AT,
    });
    expect(drafts).toEqual([]);
    expect(errors).toEqual([
      expect.objectContaining({
        record_id: "tech:example",
        reason: "homepage_url is not an https URL",
      }),
    ]);
    expect(summary.drafted.links_documentation).toBe(0);
    expect(summary.failed).toBe(1);
  });

  it("does not redraft documentation the record already has", () => {
    const record = makeRecord({
      links: {
        repository: "https://github.com/acme/example",
        documentation: "https://example.com/existing-docs",
        official_site: "https://example.com/home",
      },
    });
    expect(hasDocsGap(record)).toBe(false);
    expect(buildDraft(record, repoDoc, OBSERVED_AT)).toBeNull();
  });

  it("selects only GitHub-identified records missing documentation", () => {
    const records = [
      makeRecord({ id: "tech:alpha" }),
      makeRecord({
        id: "tech:complete",
        links: {
          repository: "https://github.com/acme/complete",
          documentation: "https://example.com/docs",
        },
      }),
      makeRecord({ id: "tech:no-github", links: { repository: null, documentation: null } }),
    ];
    expect(selectRecords(records, 20).map((r) => r.id)).toEqual(["tech:alpha"]);
  });

  it("collectDrafts continues past 404s with an error entry", async () => {
    const records = [
      makeRecord({ id: "tech:alpha" }),
      makeRecord({
        id: "tech:gone",
        links: { repository: "https://github.com/acme/gone", documentation: null },
      }),
    ];
    const seen: string[] = [];
    const fetchFn = async (input: string) => {
      seen.push(input);
      if (input.includes("gone")) return fakeResponse(404, { message: "Not Found" });
      return fakeResponse(200, repoDoc);
    };
    const { drafts, errors, summary } = await collectDrafts(records, {
      fetchFn,
      observedAt: OBSERVED_AT,
    });
    expect(seen).toEqual([
      "https://api.github.com/repos/acme/example",
      "https://api.github.com/repos/acme/gone",
    ]);
    expect(drafts.map((d) => d.record_id)).toEqual(["tech:alpha"]);
    expect(errors).toEqual([
      expect.objectContaining({ record_id: "tech:gone", reason: "HTTP 404" }),
    ]);
    expect(summary.drafted).toEqual({ links_documentation: 1 });
    expect(summary.failed).toBe(1);
  });

  it("collectDrafts stops early on rate limit instead of burning quota", async () => {
    const records = [makeRecord({ id: "tech:alpha" }), makeRecord({ id: "tech:beta" })];
    let calls = 0;
    const fetchFn = async () => {
      calls += 1;
      return fakeResponse(403, { message: "rate limited" }, { "x-ratelimit-remaining": "0" });
    };
    const { drafts, errors, summary } = await collectDrafts(records, {
      fetchFn,
      observedAt: OBSERVED_AT,
    });
    expect(calls).toBe(1);
    expect(drafts).toEqual([]);
    expect(errors).toHaveLength(1);
    expect(summary.stopped_early_rate_limit).toBe(true);
  });

  it("parses CLI args and rejects bad values", () => {
    expect(parseCliArgs([])).toMatchObject({
      limit: 500,
      outDir: "staging/github-homepage-docs",
    });
    expect(parseCliArgs(["--limit=9999"]).limit).toBe(1000);
    expect(parseCliArgs(["--limit", "42"]).limit).toBe(42);
    expect(() => parseCliArgs(["--limit", "0"])).toThrow("--limit must be a positive integer");
    expect(() => parseCliArgs(["--as-of", "2026-02-30"])).toThrow(
      "--as-of must be a real YYYY-MM-DD calendar date",
    );
    expect(() => parseCliArgs(["--nope"])).toThrow("unknown argument: --nope");
  });
});
