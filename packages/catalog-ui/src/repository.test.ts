import { makeTestRecord } from "@toolchain/catalog-core";
import type { CatalogRecord } from "@toolchain/catalog-schema";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LocalApiCatalogRepository, StaticCatalogRepository } from "./repository";

const store = new Map<string, string>();
vi.stubGlobal("localStorage", {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => void store.set(k, v),
  removeItem: (k: string) => void store.delete(k),
  clear: () => store.clear(),
});
beforeEach(() => store.clear());

function mockFetch(records: CatalogRecord[]) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => ({ ok: true, json: async () => records })),
  );
}

describe("StaticCatalogRepository", () => {
  it("lists + filters + compares", async () => {
    const a = makeTestRecord({ id: "a", name: "Alpha", summary: "testing tool" });
    const b = makeTestRecord({ id: "b", name: "Beta", kind: "library" });
    mockFetch([a, b]);
    const repo = new StaticCatalogRepository("/catalog.json");
    expect((await repo.list()).length).toBe(2);
    expect((await repo.getResource("a"))?.name).toBe("Alpha");
    expect(await repo.getResource("x")).toBeNull();
    expect((await repo.search({ query: "testing", limit: 5 })).length).toBeGreaterThan(0);
    expect((await repo.compare(["a", "b"])).ids).toEqual(["a", "b"]);
  });
  it("persists local choices", async () => {
    mockFetch([]);
    const repo = new StaticCatalogRepository();
    await repo.saveChoice({
      id: "c1",
      resource_id: "a",
      project: "p",
      rationale: "",
      constraints: [],
      alternatives: [],
      saved_at: "now",
      cited_evidence_ids: [],
    });
    expect((await repo.listChoices()).length).toBe(1);
    await repo.removeChoice("c1");
    expect((await repo.listChoices()).length).toBe(0);
  });
});

describe("LocalApiCatalogRepository", () => {
  it("lists + gets + searches via local api + local choices", async () => {
    const a = makeTestRecord({ id: "a", name: "Alpha", summary: "testing" });
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) => {
        const body = url.includes("search")
          ? [{ record: a, relevance: 1, fit: { matched: [], matchedFields: [] } }]
          : url.endsWith("/resources/a")
            ? a
            : url.endsWith("/resources/x")
              ? null
              : [a];
        return { ok: true, json: async () => body };
      }),
    );
    const repo = new LocalApiCatalogRepository("http://127.0.0.1:4173/api");
    expect((await repo.list()).length).toBe(1);
    expect((await repo.getResource("a"))?.id).toBe("a");
    expect(await repo.getResource("x")).toBeNull();
    expect((await repo.search({ query: "x", limit: 5 })).length).toBe(1);
    expect((await repo.compare(["a", "a"])).ids).toEqual(["a"]);
    await repo.saveChoice({
      id: "c",
      resource_id: "a",
      project: "p",
      rationale: "",
      constraints: [],
      alternatives: [],
      saved_at: "now",
      cited_evidence_ids: [],
    });
    expect((await repo.listChoices()).length).toBe(1);
    await repo.removeChoice("c");
    expect((await repo.listChoices()).length).toBe(0);
  });
});
