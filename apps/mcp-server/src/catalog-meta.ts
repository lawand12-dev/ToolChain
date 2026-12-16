/**
 * Catalog snapshot identity.
 *
 * Agents cache aggressively and re-fetch when they are unsure whether the
 * catalog changed. A short deterministic version lets them compare two
 * payloads without diffing bodies, and lets them cite the snapshot they used.
 *
 * The hash covers every input an agent can observe: record revisions,
 * collection membership and review dates, playbook reviews, taxonomy shape,
 * and redirects. Arbitrary record body edits are caught by the CI revision
 * gate, which requires `record_revision` to increase when a resource changes.
 */
import { createHash } from "node:crypto";
import type { CatalogSource } from "./source";

export type CatalogMeta = { version: string; records: number };

const catalogMetaCache = new WeakMap<CatalogSource, CatalogMeta>();

function computeCatalogVersionUncached(source: CatalogSource): string {
  const revisions = source.recordRevisions
    ? source.recordRevisions()
    : source.records.map((record) => ({
        id: record.id,
        record_revision: record.record_revision ?? 1,
      }));
  const parts = [
    ...revisions.map((record) => `record:${record.id}@${record.record_revision ?? 1}`),
    ...source.collections.map(
      (collection) =>
        `collection:${collection.slug}@${collection.last_reviewed_at}:${collection.members
          .map((member) => member.id)
          .sort()
          .join(",")}`,
    ),
    ...source.playbooks.map(
      (playbook) =>
        `playbook:${playbook.slug}@${playbook.last_reviewed_at}:${[
          ...(playbook.related_resource_ids ?? []),
        ]
          .sort()
          .join(",")}`,
    ),
    ...source.taxonomy.map(
      (category) =>
        `taxonomy:${category.slug}:${category.subcategories
          .map((subcategory) => subcategory.slug)
          .sort()
          .join(",")}`,
    ),
    ...(source.redirects?.redirects ?? []).map(
      (redirect) => `redirect:${redirect.from_id ?? redirect.from_path ?? ""}->${redirect.to_id}`,
    ),
  ].sort();
  return `sha256:${createHash("sha256").update(parts.join("\n")).digest("hex").slice(0, 16)}`;
}

function cachedCatalogMeta(source: CatalogSource): CatalogMeta {
  const cached = catalogMetaCache.get(source);
  if (cached) return cached;
  const meta: CatalogMeta = {
    version: computeCatalogVersionUncached(source),
    records: source.recordCount ? source.recordCount() : source.records.length,
  };
  catalogMetaCache.set(source, meta);
  return meta;
}

/** Stable short hash over the observable catalog state. */
export function computeCatalogVersion(source: CatalogSource): string {
  return cachedCatalogMeta(source).version;
}

/** Snapshot metadata attached to every successful tool payload. */
export function catalogMeta(source: CatalogSource): CatalogMeta {
  return { ...cachedCatalogMeta(source) };
}

/** Attach the snapshot identity without mutating the payload. */
export function withCatalog<T extends Record<string, unknown>>(
  out: T,
  meta: CatalogMeta,
): T & { catalog: CatalogMeta } {
  return { ...out, catalog: meta };
}
