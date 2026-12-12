/**
 * Canonical compatibility/relationship edges for a record.
 *
 * Prefer the richer canonical `relationships` list; fall back to the legacy
 * `profile.compatibility` list for older records. The two describe the same
 * edges, so merge in `version_constraint` when only the legacy field has it.
 * This single derivation keeps every transport and backend byte-identical.
 */
import type { CatalogRecord, Compatibility } from "@toolchain-run/catalog-schema";

export function recordEdges(record: CatalogRecord): Compatibility[] {
  const relationships = record.relationships ?? [];
  if (relationships.length === 0) return record.profile?.compatibility ?? [];
  const compatibility = record.profile?.compatibility ?? [];
  return relationships.map((edge) => {
    const legacy = compatibility.find(
      (candidate) => candidate.target_id === edge.target_id && candidate.relation === edge.relation,
    );
    return {
      ...edge,
      version_constraint: edge.version_constraint ?? legacy?.version_constraint ?? null,
    };
  });
}
