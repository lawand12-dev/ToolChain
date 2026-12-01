import type { CatalogRecord, CompareResult } from "./types.js";

const DEFAULT_DIMENSIONS = [
  "name",
  "kind",
  "primary_category",
  "categories",
  "summary",
  "license.spdx",
  "pricing.model",
  "lifecycle.status",
  "profile.languages",
  "profile.runtime",
  "profile.platforms",
  "profile.transports",
  "profile.unknowns",
];

/** Compare up to 5 known candidates. Never crowns a winner. */
export function compareResources(
  records: CatalogRecord[],
  ids: string[],
  dimensions?: string[],
): CompareResult {
  const byId = new Map(records.map((r) => [r.id, r]));
  const selected = [...new Set(ids)]
    .slice(0, 5)
    .map((id) => byId.get(id))
    .filter((r): r is CatalogRecord => Boolean(r));
  return {
    ids: selected.map((r) => r.id),
    records: selected,
    dimensions: dimensions ?? DEFAULT_DIMENSIONS,
  };
}
