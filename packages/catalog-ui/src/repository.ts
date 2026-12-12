import type { CompareResult, ScoredRecord, SearchFilters } from "@toolchain-run/catalog-core";
import { compareResources, searchResources } from "@toolchain-run/catalog-core";
/** CatalogRepository seam. Local API + static adapters return the same shapes. */
import type { CatalogRecord } from "@toolchain-run/catalog-schema";

export type CatalogChoice = {
  id: string;
  resource_id: string;
  project: string;
  rationale: string;
  constraints: string[];
  alternatives: string[];
  saved_at: string;
  cited_evidence_ids: string[];
};

export interface CatalogRepository {
  list(): Promise<CatalogRecord[]>;
  getResource(id: string): Promise<CatalogRecord | null>;
  search(filters: SearchFilters): Promise<ScoredRecord[]>;
  compare(ids: string[]): Promise<CompareResult>;
  listChoices(): Promise<CatalogChoice[]>;
  saveChoice(choice: CatalogChoice): Promise<void>;
  removeChoice(id: string): Promise<void>;
}

function resourceFileSlug(id: string): string {
  return id.replace(/[^a-zA-Z0-9._-]+/g, "--");
}

/** Adapter over static generated catalog JSON + optional per-resource split files. */
export class StaticCatalogRepository implements CatalogRepository {
  #records: CatalogRecord[] | null = null;
  #recordsPromise: Promise<CatalogRecord[]> | null = null;
  #redirects: Map<string, string> | null = null;
  #redirectsPromise: Promise<Map<string, string>> | null = null;
  #resourceCache = new Map<string, CatalogRecord>();
  #resourcePromises = new Map<string, Promise<CatalogRecord | null>>();

  constructor(
    private readonly url = "/catalog.json",
    private readonly storageKey = "catalog.choices.v1",
    private readonly redirectsUrl = "/downloads/latest/redirects.json",
    private readonly resourceUrlBase?: string,
  ) {}

  async #loadRedirects(): Promise<Map<string, string>> {
    if (this.#redirects) return this.#redirects;
    if (!this.#redirectsPromise) {
      this.#redirectsPromise = (async () => {
        const map = new Map<string, string>();
        try {
          const res = await fetch(this.redirectsUrl);
          if (res.ok) {
            const data = (await res.json()) as {
              redirects?: { from_id?: string | null; to_id?: string }[];
            };
            for (const r of data.redirects ?? []) {
              if (r.from_id && r.to_id) map.set(r.from_id, r.to_id);
            }
          }
        } catch {
          // redirects are optional in tests and minimal deployments
        }
        this.#redirects = map;
        return map;
      })();
    }
    return this.#redirectsPromise;
  }

  async list(): Promise<CatalogRecord[]> {
    if (this.#records) return this.#records;
    if (!this.#recordsPromise) {
      this.#recordsPromise = fetch(this.url)
        .then(async (res) => {
          if (!res.ok) throw new Error(`failed to load catalog: ${res.status}`);
          const data = (await res.json()) as CatalogRecord[];
          this.#records = data;
          return data;
        })
        .catch((err) => {
          this.#recordsPromise = null;
          throw err;
        });
    }
    return this.#recordsPromise;
  }

  async #fetchSplitResource(id: string): Promise<CatalogRecord | null> {
    if (!this.resourceUrlBase) return null;
    const cached = this.#resourceCache.get(id);
    if (cached) return cached;
    const pending = this.#resourcePromises.get(id);
    if (pending) return pending;

    const promise = (async () => {
      try {
        const res = await fetch(`${this.resourceUrlBase}/${resourceFileSlug(id)}.json`);
        if (!res.ok) return null;
        const rec = (await res.json()) as CatalogRecord;
        this.#resourceCache.set(rec.id, rec);
        return rec;
      } catch {
        return null;
      } finally {
        this.#resourcePromises.delete(id);
      }
    })();

    this.#resourcePromises.set(id, promise);
    return promise;
  }

  async getResource(id: string): Promise<CatalogRecord | null> {
    if (this.resourceUrlBase) {
      const direct = await this.#fetchSplitResource(id);
      if (direct) return direct;
      const redirects = await this.#loadRedirects();
      const targetId = redirects.get(id);
      if (targetId) {
        const redirected = await this.#fetchSplitResource(targetId);
        if (redirected) return redirected;
      }
    }

    const records = await this.list();
    const direct = records.find((r) => r.id === id);
    if (direct) return direct;
    const redirects = await this.#loadRedirects();
    const targetId = redirects.get(id);
    return targetId ? (records.find((r) => r.id === targetId) ?? null) : null;
  }

  async search(filters: SearchFilters): Promise<ScoredRecord[]> {
    return searchResources(await this.list(), filters);
  }

  async compare(ids: string[]): Promise<CompareResult> {
    return compareResources(await this.list(), ids.slice(0, 5));
  }

  async listChoices(): Promise<CatalogChoice[]> {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey) ?? "[]") as CatalogChoice[];
    } catch {
      return [];
    }
  }

  async saveChoice(choice: CatalogChoice): Promise<void> {
    const next = [...(await this.listChoices()).filter((c) => c.id !== choice.id), choice];
    localStorage.setItem(this.storageKey, JSON.stringify(next));
  }

  async removeChoice(id: string): Promise<void> {
    const next = (await this.listChoices()).filter((c) => c.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(next));
  }
}

/** Adapter over the local 127.0.0.1 API. */
export class LocalApiCatalogRepository implements CatalogRepository {
  constructor(
    private readonly base = "http://127.0.0.1:4173/api",
    private readonly storageKey = "catalog.choices.v1",
  ) {}
  async list(): Promise<CatalogRecord[]> {
    return (await (await fetch(`${this.base}/resources`)).json()) as CatalogRecord[];
  }
  async getResource(id: string): Promise<CatalogRecord | null> {
    const r = await fetch(`${this.base}/resources/${encodeURIComponent(id)}`);
    return r.ok ? ((await r.json()) as CatalogRecord) : null;
  }
  async search(filters: SearchFilters): Promise<ScoredRecord[]> {
    const qs = new URLSearchParams();
    if (filters.query) qs.set("query", filters.query);
    const r = await fetch(`${this.base}/search?${qs}`);
    return (await r.json()) as ScoredRecord[];
  }
  async compare(ids: string[]): Promise<CompareResult> {
    return compareResources(await this.list(), ids.slice(0, 5));
  }
  async listChoices(): Promise<CatalogChoice[]> {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey) ?? "[]") as CatalogChoice[];
    } catch {
      return [];
    }
  }
  async saveChoice(choice: CatalogChoice): Promise<void> {
    const next = [...(await this.listChoices()).filter((c) => c.id !== choice.id), choice];
    localStorage.setItem(this.storageKey, JSON.stringify(next));
  }
  async removeChoice(id: string): Promise<void> {
    const next = (await this.listChoices()).filter((c) => c.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(next));
  }
}
