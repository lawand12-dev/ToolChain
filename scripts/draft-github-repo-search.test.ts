import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { describe, expect, it } from "vitest";
import {
  buildDraft,
  buildSearchUrl,
  collectDrafts,
  evaluateSearchResults,
  hasRepoGap,
  normalizeRepoUrl,
  parseCliArgs,
  recordSlugFromId,
  selectRecords,
} from "./draft-github-repo-search";

const OBSERVED_AT = "2026-12-13";

function makeRecord(overrides: Record<string, unknown> = {}): CatalogRecord {
  return {
    id: "tech:foo-bar",
    name: "Foo Bar",
    license: { spdx: null, status: "unknown", evidence_ids: [] },
    links: {
      repository: null,
      documentation: "https://example.com/docs",
      official_site: "https://example.com/home",
    },
    maintainer: { name: "Acme", type: "company", url: "https://acme.example" },
    ...overrides,
  } as unknown as CatalogRecord;
}

function makeItem(overrides: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    full_name: "acme/foo-bar",
    html_url: "https://github.com/acme/foo-bar",
    description: "Foo Bar toolkit for things",
    homepage: null,
    fork: false,
    archived: false,
    owner: { login: "acme" },
    ...overrides,
  };
}

const searchDoc = (...items: Record<string, unknown>[]) => ({ total_count: items.length, items });

function fakeResponse(status: number, body: unknown, headers?: Record<string, string>) {
  return {
    ok: status >= 200 && status < 300,
    status,
    headers: { get: (name: string) => headers?.[name.toLowerCase()] ?? null },
    json: async () => body,
  };
}

describe("draft-github-repo-search acceptance", () => {
  it("derives the record slug from the last id segment", () => {
    expect(recordSlugFromId("tech:foo-bar")).toBe("foo-bar");
    expect(recordSlugFromId("mcp:airtable-mcp")).toBe("airtable-mcp");
  });

  it("selects only records with no GitHub identity at all", () => {
    expect(hasRepoGap(makeRecord())).toBe(true);
    expect(
      hasRepoGap(makeRecord({ links: { repository: "https://github.com/acme/foo-bar" } })),
    ).toBe(false);
    expect(
      hasRepoGap(
        makeRecord({
          links: { repository: null },
          external_ids: { github_repo: "acme/foo-bar" },
        }),
      ),
    ).toBe(false);
    expect(
      hasRepoGap(makeRecord({ links: { repository: "https://gitlab.com/acme/foo-bar" } })),
    ).toBe(false);
    expect(
      selectRecords(
        [
          makeRecord(),
          makeRecord({ id: "tech:done", links: { repository: "https://github.com/acme/done" } }),
        ],
        20,
      ).map((r) => r.id),
    ).toEqual(["tech:foo-bar"]);
  });

  it("builds exactly one in:name search per record", () => {
    expect(buildSearchUrl(makeRecord())).toBe(
      "https://api.github.com/search/repositories?q=foo-bar%20in%3Aname",
    );
  });

  it("normalizes repo URLs (https github.com/owner/repo, strip .git and slash)", () => {
    expect(normalizeRepoUrl("https://github.com/Acme/Foo-Bar.git/")).toBe(
      "https://github.com/Acme/Foo-Bar",
    );
    expect(normalizeRepoUrl("https://github.com/acme/foo-bar?tab=readme#x")).toBe(
      "https://github.com/acme/foo-bar",
    );
    expect(normalizeRepoUrl(null, "acme/foo-bar")).toBe("https://github.com/acme/foo-bar");
    expect(normalizeRepoUrl("https://example.com/acme/foo-bar", null)).toBeNull();
  });

  it("passes an exact-name match with secondary evidence", () => {
    const draft = buildDraft(makeRecord(), searchDoc(makeItem()), OBSERVED_AT);
    expect(draft?.source_url).toBe("https://github.com/acme/foo-bar");
    expect(draft?.fields["links.repository"]).toEqual({
      before: null,
      draft_after: "https://github.com/acme/foo-bar",
      evidence_note:
        'GitHub search exact-name match for tech:foo-bar: acme/foo-bar — "Foo Bar toolkit for things" (search rank 1, acceptance rules v1)',
    });
  });

  it("matches repo names case-insensitively and reports search rank", () => {
    const doc = searchDoc(
      makeItem({ full_name: "other/unrelated", html_url: "https://github.com/other/unrelated" }),
      makeItem({ full_name: "acme/FOO-BAR", html_url: "https://github.com/acme/FOO-BAR" }),
    );
    const draft = buildDraft(makeRecord(), doc, OBSERVED_AT);
    expect(draft?.source_url).toBe("https://github.com/acme/FOO-BAR");
    expect(draft?.fields["links.repository"]?.evidence_note).toContain("(search rank 2,");
  });

  it("accepts a spec.package_name basename exact match", () => {
    const record = makeRecord({
      id: "tech:daily-co-daily-js",
      name: "Daily.co Daily.js",
      spec: { package_name: "@daily-co/daily-js" },
    });
    const item = makeItem({
      full_name: "daily-co/daily-js",
      html_url: "https://github.com/daily-co/daily-js",
      description: "Daily.co Daily.js javascript SDK",
    });
    expect(evaluateSearchResults(record, searchDoc(item), OBSERVED_AT).skipReason).toBeNull();
    expect(buildDraft(record, searchDoc(item), OBSERVED_AT)?.source_url).toBe(
      "https://github.com/daily-co/daily-js",
    );
  });

  it("acceptance table: each failing rule skips with its own reason", () => {
    const cases: [string, CatalogRecord, unknown, string][] = [
      // fuzzy name: repo segment must EQUAL the slug, not merely resemble it
      [
        "fuzzy",
        makeRecord(),
        searchDoc(
          makeItem({
            full_name: "acme/foo-bar-extra",
            html_url: "https://github.com/acme/foo-bar-extra",
          }),
        ),
        "no_exact_match",
      ],
      ["empty", makeRecord(), searchDoc(), "no_exact_match"],
      ["fork", makeRecord(), searchDoc(makeItem({ fork: true })), "fork"],
      ["archived", makeRecord(), searchDoc(makeItem({ archived: true })), "archived"],
      [
        "ambiguous",
        makeRecord(),
        searchDoc(
          makeItem(),
          makeItem({ full_name: "other/foo-bar", html_url: "https://github.com/other/foo-bar" }),
        ),
        "ambiguous_multiple_exact_matches",
      ],
      [
        "dup-canonical (documentation)",
        makeRecord({
          links: {
            repository: null,
            documentation: "https://GITHUB.com/acme/foo-bar/",
            official_site: "https://example.com/home",
          },
        }),
        searchDoc(makeItem()),
        "duplicate_canonical",
      ],
      [
        "dup-canonical (official_site)",
        makeRecord({
          links: {
            repository: null,
            documentation: null,
            official_site: "https://github.com/acme/foo-bar.git",
          },
        }),
        searchDoc(makeItem()),
        "duplicate_canonical",
      ],
      [
        "no secondary evidence",
        makeRecord({
          maintainer: { name: "Otherco", type: "company", url: "https://otherco.example" },
        }),
        searchDoc(
          makeItem({ description: "unrelated thing", homepage: "https://unrelated.example/x" }),
        ),
        "insufficient_evidence",
      ],
    ];
    for (const [label, record, doc, reason] of cases) {
      const evaluated = evaluateSearchResults(record, doc, OBSERVED_AT);
      expect(evaluated.draft, label).toBeNull();
      expect(evaluated.skipReason, label).toBe(reason);
      expect(evaluated.errorReason, label).toBeNull();
    }
  });

  it("secondary evidence via homepage domain = official_site domain", () => {
    const item = makeItem({
      description: "unrelated thing",
      homepage: "https://www.example.com/product",
    });
    const record = makeRecord({
      maintainer: { name: "Otherco", type: "company", url: "https://otherco.example" },
    });
    expect(buildDraft(record, searchDoc(item), OBSERVED_AT)?.source_url).toBe(
      "https://github.com/acme/foo-bar",
    );
  });

  it("secondary evidence via owner login = maintainer name", () => {
    const item = makeItem({ description: null, homepage: null });
    const draft = buildDraft(makeRecord(), searchDoc(item), OBSERVED_AT);
    expect(draft?.fields["links.repository"]?.draft_after).toBe("https://github.com/acme/foo-bar");
    expect(draft?.fields["links.repository"]?.evidence_note).toContain('acme/foo-bar — ""');
  });

  it("collectDrafts runs one search per record and counts skipped_by_reason", async () => {
    const records = [
      makeRecord({ id: "tech:foo-bar" }),
      makeRecord({ id: "tech:gone-fork" }),
      makeRecord({ id: "tech:missing" }),
    ];
    const seen: string[] = [];
    const fetchFn = async (input: string) => {
      seen.push(input);
      if (input.includes("gone-fork")) {
        return fakeResponse(
          200,
          searchDoc(
            makeItem({
              full_name: "acme/gone-fork",
              html_url: "https://github.com/acme/gone-fork",
              fork: true,
            }),
          ),
        );
      }
      if (input.includes("missing")) return fakeResponse(200, searchDoc());
      return fakeResponse(200, searchDoc(makeItem()));
    };
    const { drafts, errors, summary } = await collectDrafts(records, {
      fetchFn,
      observedAt: OBSERVED_AT,
    });
    expect(seen).toHaveLength(3);
    expect(drafts.map((d) => d.record_id)).toEqual(["tech:foo-bar"]);
    expect(errors).toEqual([]);
    expect(summary.drafted).toEqual({ links_repository: 1 });
    expect(summary.skipped_by_reason).toEqual({ fork: 1, no_exact_match: 1 });
    expect(summary.selected).toBe(3);
    expect(summary.succeeded).toBe(1);
    expect(summary.failed).toBe(0);
  });

  it("collectDrafts continues past HTTP errors and stops on rate limit", async () => {
    const records = [makeRecord({ id: "tech:alpha" }), makeRecord({ id: "tech:beta" })];
    const errFetch = async (input: string) =>
      input.includes("beta")
        ? fakeResponse(500, { message: "boom" })
        : fakeResponse(
            200,
            searchDoc(
              makeItem({
                full_name: "acme/alpha",
                html_url: "https://github.com/acme/alpha",
                description: "Foo Bar alpha",
              }),
            ),
          );
    const errRun = await collectDrafts(records, { fetchFn: errFetch, observedAt: OBSERVED_AT });
    expect(errRun.drafts.map((d) => d.record_id)).toEqual(["tech:alpha"]);
    expect(errRun.errors).toEqual([
      expect.objectContaining({ record_id: "tech:beta", reason: "HTTP 500" }),
    ]);

    let calls = 0;
    const limitedFetch = async () => {
      calls += 1;
      return fakeResponse(403, { message: "rate limited" }, { "x-ratelimit-remaining": "0" });
    };
    const limited = await collectDrafts([makeRecord(), makeRecord({ id: "tech:beta" })], {
      fetchFn: limitedFetch,
      observedAt: OBSERVED_AT,
    });
    expect(calls).toBe(1);
    expect(limited.summary.stopped_early_rate_limit).toBe(true);
    expect(limited.errors).toHaveLength(1);
  });

  it("parses CLI args with default 100 / max 200", () => {
    expect(parseCliArgs([])).toMatchObject({
      limit: 100,
      offset: 0,
      outDir: "staging/github-repo-search",
    });
    expect(parseCliArgs(["--limit=9999"]).limit).toBe(200);
    expect(parseCliArgs(["--limit", "42"]).limit).toBe(42);
    expect(() => parseCliArgs(["--limit", "0"])).toThrow("--limit must be a positive integer");
    expect(() => parseCliArgs(["--as-of", "2026-02-30"])).toThrow(
      "--as-of must be a real YYYY-MM-DD calendar date",
    );
    expect(() => parseCliArgs(["--nope"])).toThrow("unknown argument: --nope");
  });

  it("parses --offset and rejects negative/non-integer values", () => {
    expect(parseCliArgs(["--offset", "31"]).offset).toBe(31);
    expect(parseCliArgs(["--offset=0"]).offset).toBe(0);
    expect(() => parseCliArgs(["--offset", "-1"])).toThrow(/non-negative integer/);
    expect(() => parseCliArgs(["--offset", "1.5"])).toThrow(/non-negative integer/);
    expect(() => parseCliArgs(["--offset"])).toThrow(/requires a value/);
  });

  it("selectRecords: offset skips ranked records before capping", () => {
    const records = [
      makeRecord({ id: "tech:aaa" }),
      makeRecord({ id: "tech:bbb" }),
      makeRecord({ id: "tech:ccc" }),
    ];
    expect(selectRecords(records, 20, new Map(), 1).map((r) => r.id)).toEqual([
      "tech:bbb",
      "tech:ccc",
    ]);
    expect(selectRecords(records, 1, new Map(), 1).map((r) => r.id)).toEqual(["tech:bbb"]);
    expect(selectRecords(records, 20, new Map(), 99)).toEqual([]);
    expect(selectRecords(records, 20, new Map(), 0).map((r) => r.id)).toEqual([
      "tech:aaa",
      "tech:bbb",
      "tech:ccc",
    ]);
  });

  it("collectDrafts: offset skips first ranked records before limit", async () => {
    const records = [
      makeRecord({ id: "tech:aaa" }),
      makeRecord({ id: "tech:bbb" }),
      makeRecord({ id: "tech:ccc" }),
    ];
    const seen: string[] = [];
    const fetchFn = async (input: string) => {
      seen.push(input);
      const slug = input.includes("bbb") ? "bbb" : "ccc";
      return fakeResponse(
        200,
        searchDoc(
          makeItem({
            full_name: `acme/${slug}`,
            html_url: `https://github.com/acme/${slug}`,
            description: `Foo Bar ${slug}`,
          }),
        ),
      );
    };
    const { drafts, summary } = await collectDrafts(records, {
      fetchFn,
      limit: 1,
      offset: 1,
      observedAt: OBSERVED_AT,
    });
    expect(seen).toHaveLength(1);
    expect(seen[0]).toContain("bbb");
    expect(drafts.map((d) => d.record_id)).toEqual(["tech:bbb"]);
    expect(summary.offset).toBe(1);
    expect(summary.selected).toBe(1);
  });
});
