import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { describe, expect, it } from "vitest";
import {
  buildDraft,
  collectDrafts,
  deriveTrackedMajors,
  githubSlug,
  hasTrackedGap,
  normalizeReleaseTag,
  parseCliArgs,
  parseNextLink,
  selectRecords,
} from "./draft-github-tracked";

const OBSERVED_AT = "2026-12-13";

function makeRecord(overrides: Record<string, unknown> = {}): CatalogRecord {
  return {
    id: "tech:example",
    name: "Example",
    versions: { scheme: "semver", latest_stable: null },
    links: { repository: "https://github.com/acme/example" },
    ...overrides,
  } as unknown as CatalogRecord;
}

function release(tag: string, publishedAt: string | null = "2025-01-01T00:00:00Z") {
  return { tag_name: tag, published_at: publishedAt };
}

function fakeResponse(status: number, body: unknown, headers?: Record<string, string>) {
  return {
    ok: status >= 200 && status < 300,
    status,
    headers: { get: (name: string) => headers?.[name.toLowerCase()] ?? null },
    json: async () => body,
  };
}

const nextLink = (url: string) => `<${url}>; rel="next", <${url}>; rel="last"`;

describe("draft-github-tracked", () => {
  it("strips a single leading v/V and accepts only numeric-dotted stable tags", () => {
    const accept: [string, string][] = [
      ["v1.2.3", "1.2.3"],
      ["V1.2.3", "1.2.3"],
      ["1.2.3", "1.2.3"],
      ["v2", "2"],
      ["2024.01", "2024.01"],
      ["v2024.10.3", "2024.10.3"],
      ["0.0.1", "0.0.1"],
    ];
    for (const [tag, expected] of accept) {
      expect(normalizeReleaseTag(tag), tag).toBe(expected);
    }
    const reject: unknown[] = [
      "v1.2.3-rc1",
      "1.2.3-beta.1",
      "v1.2.3+build",
      "release-1.2.3",
      "2024-01-15",
      "nightly-2024-01-15",
      "1.2.x",
      "vv1.2.3",
      "v",
      "",
      "latest",
      null,
      undefined,
      123,
      { tag: "1.2.3" },
    ];
    for (const tag of reject) {
      expect(normalizeReleaseTag(tag), String(tag)).toBeNull();
    }
  });

  it("derives slugs from repository URLs and external github_repo", () => {
    expect(githubSlug(makeRecord())).toBe("acme/example");
    expect(
      githubSlug(makeRecord({ links: { repository: "https://github.com/acme/example.git" } })),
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
  });

  it("excludes unversioned records entirely (selection, gap check, draft)", () => {
    const unversioned = makeRecord({
      id: "tech:unversioned",
      versions: { scheme: "unversioned", latest_stable: null },
    });
    expect(hasTrackedGap(unversioned)).toBe(false);
    expect(selectRecords([unversioned], 20)).toEqual([]);
    expect(buildDraft(unversioned, [release("v1.0.0")], OBSERVED_AT)).toBeNull();

    // Non-unversioned records missing tracked majors stay eligible.
    expect(hasTrackedGap(makeRecord())).toBe(true);
    expect(
      hasTrackedGap(makeRecord({ versions: { scheme: "semver", latest_stable: "1.0.0" } })),
    ).toBe(true);
    expect(
      hasTrackedGap(
        makeRecord({
          versions: {
            scheme: "semver",
            latest_stable: "1.0.0",
            tracked_majors: [{ major: "1", status: "current" }],
          },
        }),
      ),
    ).toBe(false);
  });

  it("groups by major with earliest published date per major", () => {
    const derived = deriveTrackedMajors([
      release("v2.1.0", "2025-06-01T00:00:00Z"),
      release("v2.0.1", "2025-02-01T00:00:00Z"),
      release("v2.0.0", "2025-01-15T00:00:00Z"),
      release("v1.9.9", "2024-03-05T00:00:00Z"),
      release("v1.0.0", "2023-05-05T00:00:00Z"),
      release("v3.0.0-rc1", "2026-01-01T00:00:00Z"),
      release("nightly", "2026-02-01T00:00:00Z"),
    ]);
    expect(derived.total).toBe(7);
    expect(derived.stableCount).toBe(5);
    expect(derived.majors).toEqual([
      { major: "1", status: "unknown", released_at: "2023-05-05" },
      { major: "2", status: "current", released_at: "2025-01-15" },
    ]);
    expect(derived.newest).toEqual({
      tag_name: "v2.1.0",
      version: "2.1.0",
      published_at: "2025-06-01T00:00:00Z",
    });
  });

  it("marks current by newest published_at, not list order", () => {
    const derived = deriveTrackedMajors([
      release("v2.0.0", "2025-01-01T00:00:00Z"),
      release("v1.5.0", "2025-09-01T00:00:00Z"),
    ]);
    expect(derived.majors).toEqual([
      { major: "1", status: "current", released_at: "2025-09-01" },
      { major: "2", status: "unknown", released_at: "2025-01-01" },
    ]);
  });

  it("builds tracked_majors plus latest_stable when both are missing", () => {
    const draft = buildDraft(
      makeRecord(),
      [release("v2.1.0", "2025-06-01T00:00:00Z"), release("v1.0.0", "2023-05-05T00:00:00Z")],
      OBSERVED_AT,
    );
    expect(draft).toEqual({
      record_id: "tech:example",
      observed_at: OBSERVED_AT,
      source_url: "https://github.com/acme/example/releases",
      fields: {
        "versions.tracked_majors": {
          before: [],
          draft_after: [
            { major: "1", status: "unknown", released_at: "2023-05-05" },
            { major: "2", status: "current", released_at: "2025-06-01" },
          ],
          evidence_note: "GitHub releases of acme/example: 2 releases, 2 majors (tag window)",
        },
        "versions.latest_stable": {
          before: null,
          draft_after: "2.1.0",
          evidence_note: 'GitHub latest release tag for acme/example: "v2.1.0"',
        },
      },
    });
  });

  it("does not draft latest_stable when present or when first release is not stable", () => {
    const releases = [release("v2.1.0", "2025-06-01T00:00:00Z")];
    const pinned = buildDraft(
      makeRecord({ versions: { scheme: "semver", latest_stable: "9.9.9" } }),
      releases,
      OBSERVED_AT,
    );
    expect(pinned?.fields["versions.tracked_majors"]).toBeDefined();
    expect(pinned?.fields["versions.latest_stable"]).toBeUndefined();

    const firstPrerelease = buildDraft(
      makeRecord(),
      [release("v3.0.0-rc1", "2026-01-01T00:00:00Z"), release("v2.0.0", "2025-01-01T00:00:00Z")],
      OBSERVED_AT,
    );
    expect(firstPrerelease?.fields["versions.tracked_majors"]?.draft_after).toEqual([
      { major: "2", status: "current", released_at: "2025-01-01" },
    ]);
    expect(firstPrerelease?.fields["versions.latest_stable"]).toBeUndefined();
  });

  it("builds no draft when the window has no stable tags", () => {
    expect(buildDraft(makeRecord(), [], OBSERVED_AT)).toBeNull();
    expect(buildDraft(makeRecord(), [release("nightly")], OBSERVED_AT)).toBeNull();
    expect(buildDraft(makeRecord(), null, OBSERVED_AT)).toBeNull();
    expect(buildDraft(makeRecord(), { tag_name: "v1.0.0" }, OBSERVED_AT)).toBeNull();
  });

  it("selects only non-unversioned records missing tracked majors with a GitHub slug", () => {
    const records = [
      makeRecord({ id: "tech:alpha" }),
      makeRecord({
        id: "tech:tracked",
        versions: {
          scheme: "semver",
          latest_stable: "1.0.0",
          tracked_majors: [{ major: "1", status: "current" }],
        },
      }),
      makeRecord({
        id: "tech:unversioned",
        versions: { scheme: "unversioned", latest_stable: null },
      }),
      makeRecord({ id: "tech:no-github", links: { repository: null } }),
    ];
    expect(selectRecords(records, 20).map((r) => r.id)).toEqual(["tech:alpha"]);
  });

  it("parses the rel=next URL from a Link header", () => {
    expect(parseNextLink(nextLink("https://api.github.com/x?page=2"))).toBe(
      "https://api.github.com/x?page=2",
    );
    expect(parseNextLink(null)).toBeNull();
    expect(parseNextLink('<https://api.github.com/x>; rel="last"')).toBeNull();
  });

  it("follows pagination and stops when no next link remains", async () => {
    const page2 = "https://api.github.com/repos/acme/example/releases?per_page=100&page=2";
    const seen: string[] = [];
    const fetchFn = async (input: string) => {
      seen.push(input);
      if (input === page2) {
        return fakeResponse(200, [release("v1.0.0", "2023-05-05T00:00:00Z")]);
      }
      return fakeResponse(200, [release("v2.0.0", "2025-01-01T00:00:00Z")], {
        link: nextLink(page2),
      });
    };
    const { drafts, errors, summary } = await collectDrafts([makeRecord()], {
      fetchFn,
      observedAt: OBSERVED_AT,
    });
    expect(seen).toEqual([
      "https://api.github.com/repos/acme/example/releases?per_page=100",
      page2,
    ]);
    expect(errors).toEqual([]);
    expect(drafts).toHaveLength(1);
    expect(drafts[0]?.fields["versions.tracked_majors"]?.draft_after).toEqual([
      { major: "1", status: "unknown", released_at: "2023-05-05" },
      { major: "2", status: "current", released_at: "2025-01-01" },
    ]);
    expect(summary.drafted).toEqual({ versions_latest_stable: 1, versions_tracked_majors: 1 });
  });

  it("caps pagination at 3 pages even when a next link always remains", async () => {
    let calls = 0;
    const fetchFn = async () => {
      calls += 1;
      return fakeResponse(200, [release("v1.0.0")], {
        link: nextLink(`https://api.github.com/repos/acme/example/releases?page=${calls + 1}`),
      });
    };
    const { drafts, summary } = await collectDrafts([makeRecord()], {
      fetchFn,
      observedAt: OBSERVED_AT,
    });
    expect(calls).toBe(3);
    expect(drafts).toHaveLength(1);
    expect(summary.succeeded).toBe(1);
  });

  it("collectDrafts records empty/stable-less windows as errors and continues past 404s", async () => {
    const records = [
      makeRecord({ id: "tech:alpha" }),
      makeRecord({
        id: "tech:empty",
        links: { repository: "https://github.com/acme/empty" },
      }),
      makeRecord({
        id: "tech:gone",
        links: { repository: "https://github.com/acme/gone" },
      }),
      makeRecord({
        id: "tech:prerelease-only",
        links: { repository: "https://github.com/acme/pre" },
      }),
    ];
    const fetchFn = async (input: string) => {
      if (input.includes("gone")) return fakeResponse(404, { message: "Not Found" });
      if (input.includes("empty")) return fakeResponse(200, []);
      if (input.includes("acme/pre")) return fakeResponse(200, [release("v1.0.0-rc1")]);
      return fakeResponse(200, [release("v1.2.3", "2025-03-01T00:00:00Z")]);
    };
    const { drafts, errors, summary } = await collectDrafts(records, {
      fetchFn,
      observedAt: OBSERVED_AT,
    });
    expect(drafts.map((d) => d.record_id)).toEqual(["tech:alpha"]);
    expect(errors).toEqual([
      expect.objectContaining({ record_id: "tech:empty", reason: "GitHub releases list is empty" }),
      expect.objectContaining({ record_id: "tech:gone", reason: "HTTP 404" }),
      expect.objectContaining({
        record_id: "tech:prerelease-only",
        reason: "no numeric-dotted stable release tags in GitHub releases window",
      }),
    ]);
    expect(summary).toMatchObject({ selected: 4, succeeded: 1, failed: 3 });
    expect(summary.stopped_early_rate_limit).toBe(false);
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

  it("parses CLI args with default limit 200 capped at 400 and rejects bad values", () => {
    expect(parseCliArgs([])).toMatchObject({ limit: 200, outDir: "staging/github-tracked" });
    expect(parseCliArgs(["--limit=9999"]).limit).toBe(400);
    expect(parseCliArgs(["--limit", "42"]).limit).toBe(42);
    expect(parseCliArgs(["--as-of", "2026-12-13"]).asOf).toBe("2026-12-13");
    expect(parseCliArgs(["--out", "staging/other"]).outDir).toBe("staging/other");
    expect(() => parseCliArgs(["--limit", "0"])).toThrow("--limit must be a positive integer");
    expect(() => parseCliArgs(["--limit", "1.5"])).toThrow("--limit must be a positive integer");
    expect(() => parseCliArgs(["--as-of", "2026-02-30"])).toThrow(
      "--as-of must be a real YYYY-MM-DD calendar date",
    );
    expect(() => parseCliArgs(["--nope"])).toThrow("unknown argument: --nope");
  });
});
