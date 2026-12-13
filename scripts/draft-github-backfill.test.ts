import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { describe, expect, it } from "vitest";
import {
  acceptableSpdxId,
  buildDraft,
  collectDrafts,
  githubSlug,
  parseCliArgs,
  selectRecords,
} from "./draft-github-backfill";

const OBSERVED_AT = "2026-12-13";

function makeRecord(overrides: Record<string, unknown> = {}): CatalogRecord {
  return {
    id: "tech:example",
    name: "Example",
    license: { spdx: null, status: "unknown", evidence_ids: [] },
    links: { repository: "https://github.com/acme/example" },
    ...overrides,
  } as unknown as CatalogRecord;
}

const repoDoc = {
  html_url: "https://github.com/acme/example",
  owner: { login: "acme", type: "Organization", html_url: "https://github.com/acme" },
};
const licenseDoc = { license: { spdx_id: "Apache-2.0" } };

function fakeResponse(status: number, body: unknown, headers?: Record<string, string>) {
  return {
    ok: status >= 200 && status < 300,
    status,
    headers: { get: (name: string) => headers?.[name.toLowerCase()] ?? null },
    json: async () => body,
  };
}

describe("draft-github-backfill", () => {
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

  it("accepts only plain SPDX ids from GitHub", () => {
    expect(acceptableSpdxId("MIT")).toBe("MIT");
    expect(acceptableSpdxId("Apache-2.0")).toBe("Apache-2.0");
    expect(acceptableSpdxId("GPL-3.0")).toBe("GPL-3.0");
    expect(acceptableSpdxId("NOASSERTION")).toBeNull();
    expect(acceptableSpdxId("OTHER")).toBeNull();
    expect(acceptableSpdxId("LicenseRef-proprietary")).toBeNull();
    expect(acceptableSpdxId(null)).toBeNull();
  });

  it("builds drafts only for fields the record still misses", () => {
    const draft = buildDraft(makeRecord(), repoDoc, licenseDoc, OBSERVED_AT);
    expect(draft?.source_url).toBe("https://github.com/acme/example");
    expect(Object.keys(draft?.fields ?? {})).toEqual(["license.spdx", "maintainer"]);
    expect(draft?.fields["license.spdx"]?.draft_after).toBe("Apache-2.0");
    expect(draft?.fields["maintainer"]?.draft_after).toEqual({
      name: "acme",
      type: "company",
      url: "https://github.com/acme",
    });

    const userOwner = buildDraft(
      makeRecord({ license: { spdx: "MIT", status: "verified", evidence_ids: [] } }),
      {
        html_url: "https://github.com/someuser/example",
        owner: { login: "someuser", type: "User", html_url: "https://github.com/someuser" },
      },
      null,
      OBSERVED_AT,
    );
    expect(Object.keys(userOwner?.fields ?? {})).toEqual(["maintainer"]);
    expect(userOwner?.fields["maintainer"]?.draft_after).toMatchObject({
      name: "someuser",
      type: "unknown",
    });
  });

  it("selects only GitHub-identified records with a gap", () => {
    const records = [
      makeRecord({ id: "tech:alpha" }),
      makeRecord({
        id: "tech:complete",
        maintainer: { name: "Acme", type: "company", url: "https://acme.example" },
        license: { spdx: "MIT", status: "verified", evidence_ids: [] },
      }),
      makeRecord({ id: "tech:no-github", links: { repository: null } }),
    ];
    expect(selectRecords(records, 20).map((r) => r.id)).toEqual(["tech:alpha"]);
  });

  it("collectDrafts fetches repo then license, continues past 404s", async () => {
    const records = [
      makeRecord({ id: "tech:alpha" }),
      makeRecord({
        id: "tech:gone",
        links: { repository: "https://github.com/acme/gone" },
      }),
    ];
    const seen: string[] = [];
    const fetchFn = async (input: string) => {
      seen.push(input);
      if (input.includes("gone")) return fakeResponse(404, { message: "Not Found" });
      if (input.endsWith("/license")) return fakeResponse(200, licenseDoc);
      return fakeResponse(200, repoDoc);
    };
    const { drafts, errors, summary } = await collectDrafts(records, {
      fetchFn,
      observedAt: OBSERVED_AT,
    });
    expect(seen).toEqual([
      "https://api.github.com/repos/acme/example",
      "https://api.github.com/repos/acme/example/license",
      "https://api.github.com/repos/acme/gone",
    ]);
    expect(drafts.map((d) => d.record_id)).toEqual(["tech:alpha"]);
    expect(errors).toEqual([
      expect.objectContaining({ record_id: "tech:gone", reason: "HTTP 404" }),
    ]);
    expect(summary.drafted).toEqual({ license_spdx: 1, maintainer: 1 });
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
    expect(parseCliArgs([])).toMatchObject({ limit: 400, outDir: "staging/github-backfill" });
    expect(parseCliArgs(["--limit=9999"]).limit).toBe(1000);
    expect(() => parseCliArgs(["--limit", "0"])).toThrow("--limit must be a positive integer");
    expect(() => parseCliArgs(["--as-of", "2026-02-30"])).toThrow(
      "--as-of must be a real YYYY-MM-DD calendar date",
    );
    expect(() => parseCliArgs(["--nope"])).toThrow("unknown argument: --nope");
  });
});
