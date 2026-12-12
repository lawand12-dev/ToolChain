import type { SearchFilters } from "@toolchain-run/catalog-core";
import { searchResources } from "@toolchain-run/catalog-core";
import type {
  CatalogRecord,
  CollectionManifest,
  PlaybookRecord,
} from "@toolchain-run/catalog-schema";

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

/** Commander repeatable-option collector: appends without mutating the previous value. */
export function collectRepeatable(value: string, previous: string[] = []): string[] {
  return [...previous, value];
}

/** Parse a --spec-equals value: "true"/"false" to boolean, numeric to number, else string. */
export function parseSpecEqualsValue(raw: string): unknown {
  if (raw === "true") return true;
  if (raw === "false") return false;
  if (/^-?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(raw)) return Number(raw);
  return raw;
}

/** Parse repeatable `--spec-equals key=value` entries into a dotted-path equality map. */
export function parseSpecEquals(values: string[]): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const entry of values) {
    const eq = entry.indexOf("=");
    if (eq <= 0) throw new Error(`invalid --spec-equals "${entry}": expected key=value`);
    out[entry.slice(0, eq)] = parseSpecEqualsValue(entry.slice(eq + 1));
  }
  return out;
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

/** List-level collection card: enough to choose a stack without member bodies. */
export function summarizeCollection(c: CollectionManifest) {
  return {
    slug: c.slug,
    title: c.title,
    collection_type: c.collection_type,
    summary: c.summary,
    member_count: c.members.length,
  };
}

/** List-level playbook card: enough to pick a playbook without pitfalls. */
export function summarizePlaybook(p: PlaybookRecord) {
  return {
    slug: p.slug,
    title: p.title,
    domain: p.domain,
    summary: p.summary,
    pitfall_count: p.pitfalls.length,
    related_resource_ids: p.related_resource_ids,
    last_reviewed_at: p.last_reviewed_at,
  };
}
