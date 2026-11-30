import { searchResources } from "@ai-agents/catalog-core";
import type { SearchFilters } from "@ai-agents/catalog-core";
import type { CatalogRecord } from "@ai-agents/catalog-schema";

export type Section = { name: string; file: string; body: string };

/** Get one section of a folder-per-tool entry (per-section retrieval). */
export function getSection(record: CatalogRecord, name: string): Section | null {
  const sections = record._sections ?? [];
  const wanted = name.toLowerCase();
  const found = sections.find((s) => s.name.toLowerCase() === wanted);
  return found ?? null;
}

export function listSections(record: CatalogRecord): string[] {
  return (record._sections ?? []).map((s) => s.name);
}

export function getResource(records: CatalogRecord[], id: string): CatalogRecord | null {
  return records.find((r) => r.id === id) ?? null;
}

export function searchCatalog(records: CatalogRecord[], filters: SearchFilters) {
  return searchResources(records, filters);
}

/** Minimal summary for CLI output. No unexplained score. */
export function summarize(r: CatalogRecord) {
  return {
    id: r.id,
    kind: r.kind,
    name: r.name,
    primary_category: r.primary_category ?? null,
    lifecycle: r.lifecycle.status,
    official_site: r.links.official_site ?? null,
  };
}
