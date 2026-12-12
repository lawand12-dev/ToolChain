import { makeTestRecord } from "@toolchain-run/catalog-core";
import type { CatalogRecord } from "@toolchain-run/catalog-schema";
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
  it("deduplicates concurrent list() fetches and loads split resources on demand", async () => {
    const a = makeTestRecord({ id: "tech:alpha", name: "Alpha", summary: "testing tool" });
    const fetchMock = vi.fn(async (url: string) => {
      if (url.endsWith("/resources-data/tech--alpha.json")) {
        return { ok: true, json: async () => ({ ...a, _body: "Full markdown body" }) };
      }
      if (url.endsWith("/catalog-lite.json")) {
        return { ok: true, json: async () => [a] };
      }
      return { ok: false, status: 404, json: async () => ({}) };
    });
    vi.stubGlobal("fetch", fetchMock);
    const repo = new StaticCatalogRepository(
      "/catalog-lite.json",
      "catalog.choices.v1",
      "/redirects.json",
      "/resources-data",
    );
    const [list1, list2] = await Promise.all([repo.list(), repo.list()]);
    expect(list1.length).toBe(1);
    expect(list2.length).toBe(1);
    expect(fetchMock.mock.calls.filter(([u]) => u === "/catalog-lite.json").length).toBe(1);

    const full = await repo.getResource("tech:alpha");
    expect(full?._body).toBe("Full markdown body");
    // Second getResource hits in-memory cache without another fetch
    expect((await repo.getResource("tech:alpha"))?.id).toBe("tech:alpha");
    expect(await repo.getResource("tech:missing")).toBeNull();
  });

  it("resolves redirects for split resources and recovers after failed list fetch", async () => {
    const target = makeTestRecord({ id: "tech:new-id", name: "New Tool" });
    let shouldFail = true;
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) => {
        if (url === "/catalog-lite.json") {
          if (shouldFail) {
            shouldFail = false;
            return { ok: false, status: 503, json: async () => [] };
          }
          return { ok: true, json: async () => [target] };
        }
        if (url === "/redirects.json") {
          return {
            ok: true,
            json: async () => ({ redirects: [{ from_id: "tech:old-id", to_id: "tech:new-id" }] }),
          };
        }
        if (url.endsWith("/resources-data/tech--new-id.json")) {
          return { ok: true, json: async () => target };
        }
        return { ok: false, status: 404, json: async () => ({}) };
      }),
    );

    const repo = new StaticCatalogRepository(
      "/catalog-lite.json",
      "catalog.choices.v1",
      "/redirects.json",
      "/resources-data",
    );
    await expect(repo.list()).rejects.toThrow("failed to load catalog: 503");
    expect((await repo.list()).length).toBe(1);
    expect((await repo.getResource("tech:old-id"))?.id).toBe("tech:new-id");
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
