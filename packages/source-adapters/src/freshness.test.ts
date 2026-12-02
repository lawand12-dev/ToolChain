import { describe, expect, it } from "vitest";
import {
  buildRegistryEndpoint,
  buildStagingMarkdownReport,
  classifyReleaseDiff,
  encodeGoModulePath,
  normalizeVersionTag,
  parsePurl,
} from "./freshness";

describe("freshness helpers", () => {
  it("parses npm, scoped npm, pypi, cargo, and golang PURLs", () => {
    expect(parsePurl("pkg:npm/%40clerk/nextjs")).toEqual({
      ecosystem: "npm",
      osvEcosystem: "npm",
      name: "@clerk/nextjs",
    });
    expect(parsePurl("pkg:pypi/fastapi")).toEqual({
      ecosystem: "pypi",
      osvEcosystem: "PyPI",
      name: "fastapi",
    });
    expect(parsePurl("pkg:cargo/jj-cli")).toEqual({
      ecosystem: "cargo",
      osvEcosystem: "crates.io",
      name: "jj-cli",
    });
    expect(parsePurl("pkg:golang/github.com/caddyserver/caddy/v2")).toEqual({
      ecosystem: "golang",
      osvEcosystem: "Go",
      name: "github.com/caddyserver/caddy/v2",
    });
    expect(parsePurl("pkg:unknown/foo")).toBeNull();
    expect(parsePurl(null)).toBeNull();
  });

  it("builds registry endpoints for npm, pypi, cargo, and golang", () => {
    expect(
      buildRegistryEndpoint({ ecosystem: "npm", osvEcosystem: "npm", name: "@clerk/nextjs" }),
    ).toEqual({
      source: "npm",
      url: "https://registry.npmjs.org/%40clerk%2Fnextjs/latest",
    });
    expect(
      buildRegistryEndpoint({ ecosystem: "pypi", osvEcosystem: "PyPI", name: "fastapi" }),
    ).toEqual({
      source: "pypi",
      url: "https://pypi.org/pypi/fastapi/json",
    });
    expect(
      buildRegistryEndpoint({ ecosystem: "cargo", osvEcosystem: "crates.io", name: "ripgrep" }),
    ).toEqual({
      source: "cargo",
      url: "https://crates.io/api/v1/crates/ripgrep",
    });
    expect(encodeGoModulePath("github.com/BurntSushi/ripgrep")).toBe(
      "github.com/!burnt!sushi/ripgrep",
    );
    expect(
      buildRegistryEndpoint({
        ecosystem: "golang",
        osvEcosystem: "Go",
        name: "github.com/BurntSushi/ripgrep",
      }),
    ).toEqual({
      source: "golang",
      url: "https://proxy.golang.org/github.com/!burnt!sushi/ripgrep/@latest",
    });
  });

  it("normalizes release tags and classifies semver diffs", () => {
    expect(normalizeVersionTag("v2.106.0")).toBe("2.106.0");
    expect(normalizeVersionTag("release-1.4.2")).toBe("1.4.2");
    expect(normalizeVersionTag("")).toBeNull();

    expect(classifyReleaseDiff("1.2.0", "2.0.0")).toBe("major");
    expect(classifyReleaseDiff("1.2.0", "1.3.0")).toBe("minor");
    expect(classifyReleaseDiff("1.2.0", "1.2.1")).toBe("patch");
    expect(classifyReleaseDiff("1.2.0", "v1.2.0")).toBe("same");
    expect(classifyReleaseDiff(null, "1.0.0")).toBe("changed");
    expect(classifyReleaseDiff("evergreen", "2026-Q4")).toBe("changed");
  });

  it("renders markdown report for empty and non-empty diffs with impact summary", () => {
    expect(buildStagingMarkdownReport([], "2026-12-01")).toContain("No new major/minor");
    const md = buildStagingMarkdownReport(
      [
        {
          resource_id: "tech:expo",
          name: "Expo",
          source: "npm",
          source_url: "https://registry.npmjs.org/expo/latest",
          recorded_version: "58.1.0",
          observed_version: "59.0.0",
          change_kind: "major",
          advisories: ["GHSA-1234"],
          impact_summary: "3 resources, 1 collection",
        },
      ],
      "2026-12-01",
    );
    expect(md).toContain("tech:expo");
    expect(md).toContain("GHSA-1234");
    expect(md).toContain("3 resources, 1 collection");
  });
});
