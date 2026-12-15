/**
 * Canonical compatibility/relationship edges for a record.
 *
 * Prefer the richer canonical `relationships` list; fall back to the legacy
 * `profile.compatibility` list for older records. The two describe the same
 * edges, so merge in `version_constraint` when only the legacy field has it.
 * This single derivation keeps every transport and backend byte-identical.
 */
import type { CatalogRecord, Compatibility } from "@toolchain-run/catalog-schema";

// Records are treated as immutable, so the derived edges for a given record
// object never change; cache them instead of re-mapping and re-scanning the
// legacy compatibility list on every call.
const edgesCache = new WeakMap<CatalogRecord, Compatibility[]>();

export function recordEdges(record: CatalogRecord): Compatibility[] {
  const cached = edgesCache.get(record);
  if (cached) return [...cached];
  const relationships = record.relationships ?? [];
  const compatibility = record.profile?.compatibility ?? [];
  const result: Compatibility[] =
    relationships.length === 0
      ? [...compatibility]
      : relationships.map((edge) => {
          const legacy = compatibility.find(
            (candidate) =>
              candidate.target_id === edge.target_id && candidate.relation === edge.relation,
          );
          return {
            ...edge,
            version_constraint: edge.version_constraint ?? legacy?.version_constraint ?? null,
          };
        });
  edgesCache.set(record, result);
  return [...result];
}
