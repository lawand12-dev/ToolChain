/**
 * Catalog snapshot identity.
 *
 * Agents cache aggressively and re-fetch when they are unsure whether the
 * catalog changed. A short deterministic version lets them compare two
 * payloads without diffing bodies, and lets them cite the snapshot they used.
 */
import { createHash } from "node:crypto";
import type { CatalogSource } from "./source";

export type CatalogMeta = { version: string; records: number };

/** Stable short hash over record revisions, collection slugs, and playbook reviews. */
export function computeCatalogVersion(source: CatalogSource): string {
  const parts = [
    ...source.records.map((record) => `${record.id}@${record.record_revision ?? 1}`).sort(),
    ...source.collections.map((collection) => `collection:${collection.slug}`).sort(),
    ...source.playbooks
      .map((playbook) => `playbook:${playbook.slug}@${playbook.last_reviewed_at}`)
      .sort(),
  ];
  return `sha256:${createHash("sha256").update(parts.join("\n")).digest("hex").slice(0, 16)}`;
}

/** Snapshot metadata attached to every successful tool payload. */
export function catalogMeta(source: CatalogSource): CatalogMeta {
  return { version: computeCatalogVersion(source), records: source.records.length };
}

/** Attach the snapshot identity without mutating the payload. */
export function withCatalog<T extends Record<string, unknown>>(
  out: T,
  meta: CatalogMeta,
): T & { catalog: CatalogMeta } {
  return { ...out, catalog: meta };
}
