import type { ScoredRecord } from "@ai-agents/catalog-core";
import { compareResources, searchResources } from "@ai-agents/catalog-core";
import type { CompareResult, SearchFilters } from "@ai-agents/catalog-core";
/** CatalogRepository seam. Local API + static adapters return the same shapes. */
import type { CatalogRecord } from "@ai-agents/catalog-schema";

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

/** Adapter over a static generated catalog.json + localStorage choices. */
export class StaticCatalogRepository implements CatalogRepository {
  #records: CatalogRecord[] | null = null;
  constructor(
    private readonly url = "/catalog.json",
    private readonly storageKey = "catalog.choices.v1",
  ) {}

  async list(): Promise<CatalogRecord[]> {
    if (!this.#records) {
      const res = await fetch(this.url);
      if (!res.ok) throw new Error(`failed to load catalog: ${res.status}`);
      this.#records = (await res.json()) as CatalogRecord[];
    }
    return this.#records;
  }
  async getResource(id: string): Promise<CatalogRecord | null> {
    return (await this.list()).find((r) => r.id === id) ?? null;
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
