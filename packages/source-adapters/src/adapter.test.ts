import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { toStaging } from "./adapter";
import type { SourceObservation } from "./parse";

const observations: SourceObservation[] = [
  {
    source_url: "https://example.com/tool",
    source_type: "official_documentation",
    observed_at: "2026-12-01",
    raw: { name: "Tool" },
    verification: "unknown",
    confidence: "low",
  },
];

describe("toStaging", () => {
  let root: string;

  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), "toolchain-staging-"));
  });

  afterEach(() => {
    rmSync(root, { recursive: true, force: true });
  });

  it("creates the adapter directory and writes the observations", () => {
    const file = toStaging("example", observations, root);

    expect(file.startsWith(join(root, "example"))).toBe(true);
    expect(existsSync(file)).toBe(true);
    expect(JSON.parse(readFileSync(file, "utf8"))).toEqual(observations);
  });

  it("reuses an existing adapter directory", () => {
    toStaging("example", observations, root);
    const second = toStaging("example", observations, root);

    expect(existsSync(second)).toBe(true);
    expect(readdirSync(join(root, "example")).length).toBeGreaterThan(0);
  });

  it("keeps separate adapters in separate directories", () => {
    toStaging("alpha", observations, root);
    toStaging("beta", observations, root);

    expect(readdirSync(root).sort()).toEqual(["alpha", "beta"]);
  });
});
