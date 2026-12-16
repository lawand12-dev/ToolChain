import { describe, expect, it } from "vitest";
import {
  getEcosystemView,
  inferRecordEcosystems,
  matchesEcosystem,
  normalizeEcosystemSlug,
} from "./ecosystems";
import { filterResources } from "./filter";
import { makeTestRecord } from "./make-test-record";

describe("ecosystems", () => {
  const npmTool = makeTestRecord({
    id: "tech:npm",
    name: "npm",
    kind: "runtime_toolchain",
    subcategory: "package-managers",
    target_ecosystems: ["javascript-typescript"],
    manifest_file: "package.json",
  });
  const uvTool = makeTestRecord({
    id: "tech:uv",
    name: "uv",
    kind: "runtime_toolchain",
    subcategory: "package-managers",
    target_ecosystems: ["python"],
    profile: { languages: ["Rust"] },
    manifest_file: "pyproject.toml",
  });
  const tokioTool = makeTestRecord({
    id: "tech:tokio",
    name: "Tokio",
    kind: "library",
    subcategory: "async-concurrency",
    external_ids: { crates_crate: "tokio" },
    manifest_file: "Cargo.toml",
  });
  const pgTool = makeTestRecord({
    id: "tech:postgresql",
    name: "PostgreSQL",
    kind: "database_engine",
    subcategory: "relational-databases",
    target_ecosystems: ["polyglot"],
  });

  it("normalizes aliases and preserves explicit target_ecosystems over implementation language", () => {
    expect(normalizeEcosystemSlug("Cargo")).toBe("rust");
    expect(normalizeEcosystemSlug("ts")).toBe("javascript-typescript");
    expect(normalizeEcosystemSlug("golang")).toBe("go");
    expect(inferRecordEcosystems(uvTool)).toEqual(["python"]);
    expect(inferRecordEcosystems(tokioTool)).toEqual(["rust"]);
  });

  it("hard-blocks JS/Python tools from Rust ecosystem queries while allowing polyglot stores", () => {
    expect(matchesEcosystem(npmTool, "rust")).toBe(false);
    expect(matchesEcosystem(uvTool, "rust")).toBe(false);
    expect(matchesEcosystem(tokioTool, "rust")).toBe(true);
    expect(matchesEcosystem(pgTool, "rust")).toBe(true);
    expect(matchesEcosystem(pgTool, "rust", { includePolyglot: false })).toBe(false);

    const filtered = filterResources([npmTool, uvTool, tokioTool, pgTool], { ecosystem: "rust" });
    expect(filtered.map((r) => r.id)).toEqual(["tech:tokio", "tech:postgresql"]);
  });

  it("builds grouped ecosystem view with native tools ahead of polyglot", () => {
    const view = getEcosystemView([npmTool, uvTool, tokioTool, pgTool], "rust");
    expect(view).not.toBeNull();
    expect(view?.ecosystem).toBe("rust");
    expect(view?.total_native).toBe(1);
    expect(view?.total_polyglot).toBe(1);
    expect(view?.layers["async-concurrency"]?.[0]?.id).toBe("tech:tokio");
    expect(view?.layers["relational-databases"]?.[0]?.id).toBe("tech:postgresql");
    expect(view?.layers["package-managers"]).toBeUndefined();
  });
});
