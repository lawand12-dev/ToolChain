import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { describe, expect, it } from "vitest";
import {
  collectDrafts,
  cratesRepositoryCandidate,
  normalizeRepositoryUrl,
  npmRepositoryCandidate,
  parseCliArgs,
  pypiRepositoryCandidate,
  registryIdentity,
  selectRecords,
} from "./draft-repo-links-registries";

const OBSERVED_AT = "2026-12-13";

function makeRecord(overrides: Record<string, unknown> = {}): CatalogRecord {
  return {
    id: "tech:example",
    name: "Example",
    links: { repository: null, official_site: null, documentation: null },
    ...overrides,
  } as unknown as CatalogRecord;
}

describe("draft-repo-links-registries", () => {
  it("normalizes git/ssh/scp repository URLs to https", () => {
    expect(normalizeRepositoryUrl("git+https://github.com/owner/repo.git")).toBe(
      "https://github.com/owner/repo",
    );
    expect(normalizeRepositoryUrl("git://github.com/owner/repo.git")).toBe(
      "https://github.com/owner/repo",
    );
    expect(normalizeRepositoryUrl("ssh://git@github.com/owner/repo.git")).toBe(
      "https://github.com/owner/repo",
    );
    expect(normalizeRepositoryUrl("git@github.com:owner/repo.git")).toBe(
      "https://github.com/owner/repo",
    );
    expect(normalizeRepositoryUrl("http://github.com/owner/repo/")).toBe(
      "https://github.com/owner/repo",
    );
    expect(normalizeRepositoryUrl("https://user:pass@github.com/owner/repo")).toBe(
      "https://github.com/owner/repo",
    );
  });

  it("rejects URLs that cannot become honest https repository links", () => {
    expect(normalizeRepositoryUrl("http://example.com/owner/repo")).toBeNull();
    expect(normalizeRepositoryUrl("https://github.com/")).toBeNull();
    expect(normalizeRepositoryUrl("ftp://github.com/owner/repo")).toBeNull();
    expect(normalizeRepositoryUrl("not a url")).toBeNull();
    expect(normalizeRepositoryUrl(null)).toBeNull();
    expect(normalizeRepositoryUrl(42)).toBeNull();
  });

  it("reads npm repository from string, object, or latest version document", () => {
    expect(npmRepositoryCandidate({ repository: "https://github.com/a/b" })).toBe(
      "https://github.com/a/b",
    );
    expect(npmRepositoryCandidate({ repository: { url: "git+https://github.com/a/b.git" } })).toBe(
      "git+https://github.com/a/b.git",
    );
    expect(
      npmRepositoryCandidate({
        "dist-tags": { latest: "1.0.0" },
        versions: { "1.0.0": { repository: { type: "git", url: "https://github.com/a/b" } } },
      }),
    ).toBe("https://github.com/a/b");
    expect(npmRepositoryCandidate({})).toBeNull();
  });

  it("reads PyPI project URLs by label priority and github home_page only", () => {
    expect(
      pypiRepositoryCandidate({
        info: {
          project_urls: {
            Documentation: "https://docs.example.com",
            Code: "https://github.com/a/code",
            Source: "https://github.com/a/source",
          },
        },
      }),
    ).toBe("https://github.com/a/source");
    expect(
      pypiRepositoryCandidate({
        info: { project_urls: { Repository: "https://github.com/a/r" } },
      }),
    ).toBe("https://github.com/a/r");
    expect(
      pypiRepositoryCandidate({
        info: { project_urls: null, home_page: "https://github.com/a/home" },
      }),
    ).toBe("https://github.com/a/home");
    expect(
      pypiRepositoryCandidate({
        info: { project_urls: null, home_page: "https://example.com/project" },
      }),
    ).toBeNull();
  });

  it("reads crates repository and resolves identities", () => {
    expect(cratesRepositoryCandidate({ crate: { repository: "https://github.com/a/c" } })).toBe(
      "https://github.com/a/c",
    );
    expect(cratesRepositoryCandidate({ crate: {} })).toBeNull();
    expect(registryIdentity(makeRecord({ external_ids: { npm_package: "pkg" } }))).toEqual({
      ecosystem: "npm",
      packageName: "pkg",
    });
    expect(
      registryIdentity(makeRecord({ spec: { package_ecosystem: "PyPI", package_name: "pp" } })),
    ).toEqual({ ecosystem: "pypi", packageName: "pp" });
    expect(
      registryIdentity(
        makeRecord({ spec: { package_ecosystem: "crates.io", package_name: "cc" } }),
      ),
    ).toEqual({ ecosystem: "crates", packageName: "cc" });
    expect(registryIdentity(makeRecord())).toBeNull();
  });

  it("selects only records missing repository with a registry identity", () => {
    const records = [
      makeRecord({ id: "tech:alpha", external_ids: { npm_package: "alpha" } }),
      makeRecord({
        id: "tech:has-repo",
        external_ids: { npm_package: "x" },
        links: { repository: "https://github.com/a/b" },
      }),
      makeRecord({ id: "tech:no-identity" }),
    ];
    expect(selectRecords(records, 20).map((r) => r.id)).toEqual(["tech:alpha"]);
  });

  it("collectDrafts skips canonical duplicates and records fetch errors", async () => {
    const records = [
      makeRecord({
        id: "tech:dupe",
        external_ids: { npm_package: "dupe" },
        links: {
          repository: null,
          official_site: "https://github.com/a/dupe",
          documentation: null,
        },
      }),
      makeRecord({ id: "tech:good", external_ids: { pypi_package: "good" } }),
      makeRecord({ id: "tech:boom", external_ids: { crates_crate: "boom" } }),
    ];
    const docs: Record<string, unknown> = {
      "https://registry.npmjs.org/dupe": {
        repository: { url: "git+https://github.com/a/dupe.git" },
      },
      "https://pypi.org/pypi/good/json": {
        info: { project_urls: { Source: "https://github.com/a/good" } },
      },
    };
    const fetchFn = async (input: string) => {
      if (input.includes("boom")) throw new Error("network down");
      return { ok: true, status: 200, json: async () => docs[input] };
    };
    const { drafts, errors, summary } = await collectDrafts(records, {
      fetchFn,
      observedAt: OBSERVED_AT,
    });
    expect(drafts).toEqual([
      expect.objectContaining({
        record_id: "tech:good",
        fields: {
          "links.repository": expect.objectContaining({
            draft_after: "https://github.com/a/good",
          }),
        },
      }),
    ]);
    expect(errors).toEqual([
      expect.objectContaining({ record_id: "tech:boom", reason: "network down" }),
    ]);
    expect(summary).toMatchObject({
      selected: 3,
      drafted: 1,
      skipped_dupes: 1,
      failed: 1,
      by_ecosystem: { npm: 0, pypi: 1, crates: 0 },
    });
  });

  it("parses CLI args and rejects bad values", () => {
    expect(parseCliArgs([])).toMatchObject({ limit: 200, outDir: "staging/repo-links-registries" });
    expect(parseCliArgs(["--limit=9999"]).limit).toBe(1000);
    expect(() => parseCliArgs(["--limit", "0"])).toThrow("--limit must be a positive integer");
    expect(() => parseCliArgs(["--as-of", "2026-13-01"])).toThrow(
      "--as-of must be a real YYYY-MM-DD calendar date",
    );
    expect(() => parseCliArgs(["--nope"])).toThrow("unknown argument: --nope");
  });
});
