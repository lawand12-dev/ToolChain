import { compareResources } from "@toolchain/catalog-core";
import type { Kind } from "@toolchain/catalog-schema";
import type { CatalogDb } from "@toolchain/catalog-store-sqlite";
/** Read-only tool logic over the shared catalog store. No protocol concerns. */
import {
  allRecords,
  searchCatalog,
  getResource as storeGetResource,
} from "@toolchain/catalog-store-sqlite";

export type SearchArgs = {
  query?: string;
  kind?: Kind[];
  categories?: string[];
  limit?: number;
  includeUnknown?: boolean;
};

export function searchResources(c: CatalogDb, args: SearchArgs) {
  const results = searchCatalog(c, {
    query: args.query,
    kind: args.kind,
    categories: args.categories,
    limit: Math.min(args.limit ?? 5, 20),
  });
  const items = results.map((s) => ({
    id: s.record.id,
    kind: s.record.kind,
    name: s.record.name,
    summary: s.record.summary,
    primary_category: s.record.primary_category ?? null,
    categories: s.record.categories,
    match_reasons: s.fit.matched,
    matched_fields: s.fit.matchedFields,
    license_spdx: s.record.license?.spdx ?? null,
    license_status: s.record.license?.status ?? "unknown",
    pricing_model: s.record.pricing?.model ?? "unknown",
    lifecycle_status: s.record.lifecycle.status,
    freshness: `checked ${s.record.lifecycle.checked_at}`,
    evidence_ids: (s.record.evidence ?? []).map((e) => e.id),
    links: {
      official_site: s.record.links?.official_site ?? null,
      documentation: s.record.links?.documentation ?? null,
    },
  }));
  return {
    items,
    meta: { total: items.length, returned: items.length, query: args.query ?? null },
  };
}

export function getResource(c: CatalogDb, id: string, section?: string) {
  const rec = storeGetResource(c, id);
  if (!rec) return { found: false, id, error: `not found: ${id}` };
  if (section) {
    const sections = rec._sections ?? [];
    const found = sections.find((s) => s.name.toLowerCase() === section.toLowerCase());
    if (!found) {
      return {
        found: true,
        id,
        section,
        error: `no section "${section}"`,
        available_sections: sections.map((s) => s.name),
      };
    }
    return { found: true, id, section: found.name, body: found.body };
  }
  return { found: true, resource: rec };
}

export function compareResourcesTool(c: CatalogDb, ids: string[]) {
  const records = allRecords(c);
  const known = ids.filter((id) => records.some((r) => r.id === id));
  const missing = ids.filter((id) => !known.includes(id));
  const result = compareResources(records, known.slice(0, 5));
  return { ...result, missing_ids: missing, note: "No winner is declared; the caller decides." };
}
