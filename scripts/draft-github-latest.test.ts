import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { describe, expect, it } from "vitest";
import {
  buildDraft,
  collectDrafts,
  githubSlug,
  normalizeReleaseTag,
  parseCliArgs,
  selectRecords,
} from "./draft-github-latest";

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

const releaseDoc = {
  tag_name: "v1.2.3",
  html_url: "https://github.com/acme/example/releases/tag/v1.2.3",
};

function fakeResponse(status: number, body: unknown, headers?: Record<string, string>) {
  return {
    ok: status >= 200 && status < 300,
    status,
    headers: { get: (name: string) => headers?.[name.toLowerCase()] ?? null },
    json: async () => body,
  };
}

describe("draft-github-latest", () => {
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
  });

  it("builds a versions.latest_stable draft with sourced evidence note and source_url", () => {
    const draft = buildDraft(makeRecord(), releaseDoc, OBSERVED_AT);
    expect(draft).toEqual({
      record_id: "tech:example",
      observed_at: OBSERVED_AT,
      source_url: "https://github.com/acme/example/releases/tag/v1.2.3",
      fields: {
        "versions.latest_stable": {
          before: null,
          draft_after: "1.2.3",
          evidence_note: 'GitHub latest release tag for acme/example: "v1.2.3"',
        },
      },
    });

    const fallback = buildDraft(
      makeRecord(),
      { tag_name: "2024.01", html_url: "http://not-https.example/x" },
      OBSERVED_AT,
    );
    expect(fallback?.source_url).toBe("https://github.com/acme/example/releases/latest");
    expect(fallback?.fields["versions.latest_stable"]?.draft_after).toBe("2024.01");

    const noHtml = buildDraft(makeRecord(), { tag_name: "V2.0" }, OBSERVED_AT);
    expect(noHtml?.source_url).toBe("https://github.com/acme/example/releases/latest");
  });

  it("builds no draft when latest_stable is already present (gating)", () => {
    const pinned = makeRecord({
      versions: { scheme: "semver", latest_stable: "9.9.9" },
    });
    expect(buildDraft(pinned, releaseDoc, OBSERVED_AT)).toBeNull();
    expect(selectRecords([pinned], 20)).toEqual([]);
  });

  it("builds no draft for non-numeric-dotted tags", () => {
    expect(buildDraft(makeRecord(), { tag_name: "v1.2.3-rc1" }, OBSERVED_AT)).toBeNull();
    expect(buildDraft(makeRecord(), { tag_name: "nightly" }, OBSERVED_AT)).toBeNull();
    expect(buildDraft(makeRecord(), null, OBSERVED_AT)).toBeNull();
    expect(buildDraft(makeRecord(), {}, OBSERVED_AT)).toBeNull();
  });

  it("selects only records missing latest_stable with a GitHub slug", () => {
    const records = [
      makeRecord({ id: "tech:alpha" }),
      makeRecord({
        id: "tech:missing-versions",
        versions: undefined,
      }),
      makeRecord({
        id: "tech:pinned",
        versions: { scheme: "semver", latest_stable: "1.0.0" },
      }),
      makeRecord({ id: "tech:no-github", links: { repository: null } }),
    ];
    expect(
      selectRecords(records, 20)
        .map((r) => r.id)
        .sort(),
    ).toEqual(["tech:alpha", "tech:missing-versions"]);
  });

  it("collectDrafts continues past 404s (no releases) and drafts the rest", async () => {
    const records = [
      makeRecord({ id: "tech:alpha" }),
      makeRecord({
        id: "tech:no-releases",
        links: { repository: "https://github.com/acme/noreleases" },
      }),
      makeRecord({
        id: "tech:beta",
        links: { repository: "https://github.com/acme/beta" },
      }),
    ];
    const seen: string[] = [];
    const fetchFn = async (input: string) => {
      seen.push(input);
      if (input.includes("noreleases")) return fakeResponse(404, { message: "Not Found" });
      if (input.includes("beta")) {
        return fakeResponse(200, {
          tag_name: "3.4.5",
          html_url: "https://github.com/acme/beta/releases/tag/3.4.5",
        });
      }
      return fakeResponse(200, releaseDoc);
    };
    const { drafts, errors, summary } = await collectDrafts(records, {
      fetchFn,
      observedAt: OBSERVED_AT,
    });
    expect(seen.every((u) => u.endsWith("/releases/latest"))).toBe(true);
    expect(seen).toHaveLength(3);
    expect(drafts.map((d) => d.record_id)).toEqual(["tech:alpha", "tech:beta"]);
    expect(errors).toEqual([
      expect.objectContaining({ record_id: "tech:no-releases", reason: "HTTP 404" }),
    ]);
    expect(summary).toMatchObject({ selected: 3, succeeded: 2, failed: 1 });
    expect(summary.drafted).toEqual({ versions_latest_stable: 2 });
    expect(summary.stopped_early_rate_limit).toBe(false);
  });

  it("collectDrafts records non-draftable tags as errors and continues", async () => {
    const records = [
      makeRecord({ id: "tech:alpha" }),
      makeRecord({
        id: "tech:beta",
        links: { repository: "https://github.com/acme/beta" },
      }),
    ];
    const fetchFn = async (input: string) => {
      if (input.includes("beta")) return fakeResponse(200, { tag_name: "v1.0.0-rc1" });
      return fakeResponse(200, releaseDoc);
    };
    const { drafts, errors, summary } = await collectDrafts(records, {
      fetchFn,
      observedAt: OBSERVED_AT,
    });
    expect(drafts.map((d) => d.record_id)).toEqual(["tech:alpha"]);
    expect(errors).toEqual([
      expect.objectContaining({
        record_id: "tech:beta",
        reason: 'latest release tag "v1.0.0-rc1" is not a numeric-dotted stable version',
      }),
    ]);
    expect(summary.succeeded).toBe(1);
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

  it("parses CLI args with default limit 300 capped at 500 and rejects bad values", () => {
    expect(parseCliArgs([])).toMatchObject({ limit: 300, outDir: "staging/github-latest" });
    expect(parseCliArgs(["--limit=9999"]).limit).toBe(500);
    expect(parseCliArgs(["--limit", "42"]).limit).toBe(42);
    expect(parseCliArgs(["--as-of", "2026-12-13"]).asOf).toBe("2026-12-13");
    expect(() => parseCliArgs(["--limit", "0"])).toThrow("--limit must be a positive integer");
    expect(() => parseCliArgs(["--limit", "1.5"])).toThrow("--limit must be a positive integer");
    expect(() => parseCliArgs(["--as-of", "2026-02-30"])).toThrow(
      "--as-of must be a real YYYY-MM-DD calendar date",
    );
    expect(() => parseCliArgs(["--nope"])).toThrow("unknown argument: --nope");
  });
});
