import { describe, expect, it } from "vitest";
import { normalizeSpdx, parseGithubUrl, parseNpmSpec } from "./parse";

describe("normalizeSpdx", () => {
  it("normalizes common aliases", () => {
    expect(normalizeSpdx("mit")).toBe("MIT");
    expect(normalizeSpdx("Apache 2.0")).toBe("Apache-2.0");
    expect(normalizeSpdx("GPL-3.0")).toBe("GPL-3.0-only");
  });
  it("keeps SPDX-looking ids", () => {
    expect(normalizeSpdx("MIT")).toBe("MIT");
    expect(normalizeSpdx("PostgreSQL")).toBe("PostgreSQL");
  });
  it("null for unknown/empty", () => {
    expect(normalizeSpdx("")).toBeNull();
    expect(normalizeSpdx(null)).toBeNull();
    expect(normalizeSpdx("Proprietary stuff here")).toBeNull();
  });
});

describe("parseGithubUrl", () => {
  it("parses https and ssh forms", () => {
    expect(parseGithubUrl("https://github.com/vercel/next.js")).toEqual({
      owner: "vercel",
      repo: "next.js",
    });
    expect(parseGithubUrl("git@github.com:supabase/supabase.git")).toEqual({
      owner: "supabase",
      repo: "supabase",
    });
    expect(parseGithubUrl("https://github.com/vitest-dev/vitest/releases")).toEqual({
      owner: "vitest-dev",
      repo: "vitest",
    });
  });
  it("null for non-github", () => {
    expect(parseGithubUrl("https://gitlab.com/a/b")).toBeNull();
    expect(parseGithubUrl(null)).toBeNull();
  });
  it("handles long near-match repetitions (ReDoS) linearly", () => {
    // No second slash after the owner run: never a valid owner/repo pair.
    expect(parseGithubUrl(`github.com/${"!".repeat(10_000)}`)).toBeNull();
    expect(parseGithubUrl("github.com:!".repeat(2_000))).toBeNull();
    expect(parseGithubUrl(`github.com/${"!".repeat(5_000)}`)).toBeNull();
    // Repeated valid-looking prefix whose suffix contains a newline never
    // reaches end-of-input (the old pattern's `.*$` could not cross it).
    expect(parseGithubUrl(`${"github.com/!/!#".repeat(2_000)}\n${"x".repeat(1_000)}`)).toBeNull();
    // Long but valid owner/repo segments parse exactly.
    const owner = "o".repeat(5_000);
    const repo = "r".repeat(5_000);
    expect(parseGithubUrl(`https://github.com/${owner}/${repo}`)).toEqual({ owner, repo });
    expect(parseGithubUrl(`https://github.com/${owner}/${repo}.git/${"p".repeat(5_000)}`)).toEqual({
      owner,
      repo,
    });
  });
});

describe("parseNpmSpec", () => {
  it("parses name + version", () => {
    expect(parseNpmSpec("vitest@3.0.0")).toEqual({ name: "vitest", version: "3.0.0" });
    expect(parseNpmSpec("vitest")).toEqual({ name: "vitest", version: null });
  });
  it("handles scoped packages", () => {
    expect(parseNpmSpec("@supabase/supabase-js@2.0.0")).toEqual({
      name: "@supabase/supabase-js",
      version: "2.0.0",
    });
    expect(parseNpmSpec("@supabase/supabase-js")).toEqual({
      name: "@supabase/supabase-js",
      version: null,
    });
  });
});
