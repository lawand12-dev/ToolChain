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
