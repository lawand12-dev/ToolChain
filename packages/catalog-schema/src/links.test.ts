import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  auditResourceLinks,
  canonicalizeUrl,
  classifySourceAuthority,
  extractHostDomain,
} from "./links.js";
import type { CatalogRecord } from "./types.js";
import { validateBrandAssets } from "./validate.js";

describe("canonicalizeUrl and extractHostDomain", () => {
  it("normalizes casing, ports, tracking params, .git, and trailing slashes", () => {
    expect(canonicalizeUrl(null)).toBeNull();
    expect(canonicalizeUrl("   ")).toBeNull();
    expect(canonicalizeUrl("not a url")).toBeNull();
    expect(canonicalizeUrl("javascript:alert(1)")).toBeNull();
    expect(canonicalizeUrl("http://Example.com:80/")).toBe("http://example.com");
    expect(canonicalizeUrl("https://www.postgresql.org:443/")).toBe("https://www.postgresql.org");
    expect(
      canonicalizeUrl("HTTPS://GitHub.com/Vercel/Next.js.git/?utm_source=x&b=2&a=1#readme"),
    ).toBe("https://github.com/Vercel/Next.js?a=1&b=2");
    expect(extractHostDomain("https://www.postgresql.org/docs")).toBe("postgresql.org");
    expect(extractHostDomain("bad")).toBeNull();
  });
});

describe("classifySourceAuthority", () => {
  const links = {
    official_site: "https://nextjs.org",
    documentation: "https://docs.example-tool.dev/guide",
    repository: "https://github.com/vercel/next.js",
  };

  it("distinguishes official docs, repo, registry, advisory, and third-party URLs", () => {
    expect(classifySourceAuthority("not-a-url", links)).toBe("third_party");
    expect(classifySourceAuthority("https://nextjs.org/docs/app", links)).toBe("official_primary");
    expect(classifySourceAuthority("https://sub.docs.example-tool.dev/api", links)).toBe(
      "official_primary",
    );
    expect(classifySourceAuthority("https://github.com/vercel/next.js/releases", links)).toBe(
      "official_repository",
    );
    expect(classifySourceAuthority("https://registry.npmjs.org/next", links)).toBe(
      "package_registry",
    );
    expect(classifySourceAuthority("https://osv.dev/vulnerability/GHSA-1", links)).toBe(
      "security_advisory",
    );
    expect(
      classifySourceAuthority("https://github.com/vercel/next.js/security/advisories", links),
    ).toBe("security_advisory");
    expect(classifySourceAuthority("https://blog.example.com/nextjs-tips", links)).toBe(
      "third_party",
    );
  });
});

describe("auditResourceLinks", () => {
  it("flags invalid URLs, repo-as-site duplicates, and multi-field duplicates", () => {
    const multiDup = {
      id: "tech:sample",
      links: {
        official_site: "https://github.com/org/repo/",
        repository: "https://github.com/org/repo.git",
        documentation: "https://github.com/org/repo?utm_source=docs",
      },
    } as unknown as CatalogRecord;

    const issues = auditResourceLinks(multiDup);
    expect(issues).toHaveLength(1);
    expect(issues[0]?.kind).toBe("duplicate_canonical_url");
    expect(issues[0]?.fields).toEqual(["official_site", "repository", "documentation"]);

    const repoPairAndBad = {
      id: "tech:repo-only",
      links: {
        official_site: "https://github.com/org/only-repo",
        repository: "https://github.com/org/only-repo.git",
        changelog: "ftp://invalid.example/changelog",
      },
    } as unknown as CatalogRecord;

    const pairIssues = auditResourceLinks(repoPairAndBad);
    expect(pairIssues.some((i) => i.kind === "invalid_url" && i.severity === "error")).toBe(true);
    expect(pairIssues.some((i) => i.kind === "repo_duplicated_as_official_site")).toBe(true);
  });
});

describe("validateBrandAssets", () => {
  it("validates the live knowledge/brand-icons.json registry", () => {
    const raw = JSON.parse(readFileSync("knowledge/brand-icons.json", "utf8")) as unknown;
    const res = validateBrandAssets(raw);
    expect(res.valid, JSON.stringify(res.errors)).toBe(true);
  });

  it("rejects non-HTTPS asset URLs and invalid resource ID keys", () => {
    const res = validateBrandAssets({
      schema_version: "1.1.0",
      source: "test",
      verified_at: "2026-12-02",
      icons: {
        "invalid-key": { url: "http://example.com/a.png", mode: "light" },
      },
    });
    expect(res.valid).toBe(false);
  });
});
