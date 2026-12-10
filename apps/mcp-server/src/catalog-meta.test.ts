import { describe, expect, it } from "vitest";
import { catalogMeta, computeCatalogVersion, withCatalog } from "./catalog-meta";
import type { CatalogSource } from "./source";

function fakeSource(): CatalogSource {
  return {
    records: [
      { id: "tech:b", record_revision: 2 },
      { id: "tech:a", record_revision: 1 },
    ] as never,
    taxonomy: [],
    collections: [{ slug: "stack" }] as never,
    playbooks: [{ slug: "p", last_reviewed_at: "2026-12-01" }] as never,
    redirects: { schema_version: "1.0.0", redirects: [] },
    skillMarkdown: "",
    resolveId: (raw: string) => ({ canonicalId: raw, redirectedFrom: null }),
    search: () => ({ items: [], total: 0, query: "" }) as never,
  };
}

describe("catalog snapshot identity", () => {
  it("is stable across record order and changes with a revision", () => {
    const source = fakeSource();
    const version = computeCatalogVersion(source);
    expect(computeCatalogVersion({ ...source, records: [...source.records].reverse() })).toBe(
      version,
    );
    expect(version).toMatch(/^sha256:[a-f0-9]{16}$/);
    const bumped = {
      ...source,
      records: [
        { id: "tech:a", record_revision: 9 },
        { id: "tech:b", record_revision: 2 },
      ],
    } as CatalogSource;
    expect(computeCatalogVersion(bumped)).not.toBe(version);
  });

  it("attaches metadata without mutating the payload", () => {
    const out = { items: [] };
    const decorated = withCatalog(out, catalogMeta(fakeSource()));
    expect(decorated.catalog.records).toBe(2);
    expect("catalog" in out).toBe(false);
  });
});
