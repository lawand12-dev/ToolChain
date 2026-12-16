/**
 * Canonical compatibility/relationship edges for a record.
 *
 * Prefer the richer canonical `relationships` list; fall back to the legacy
 * `profile.compatibility` list for older records. The two describe the same
 * edges, so merge in `version_constraint` when only the legacy field has it.
 * This single derivation keeps every transport and backend byte-identical.
 */
import type { CatalogRecord, Compatibility, Relation } from "@toolchain-run/catalog-schema";

export const SYMMETRIC_RELATIONS: ReadonlySet<Relation> = new Set<Relation>([
  "alternative_to",
  "incompatible_with",
]);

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

/**
 * Auto-materialize symmetric reverse edges (`alternative_to`,
 * `incompatible_with`) across a catalog record array without mutating inputs.
 * Authoring `A alternative_to B` automatically surfaces `B alternative_to A`
 * with swapped version ranges if not already explicitly authored on B.
 */
export function materializeSymmetricEdges(records: CatalogRecord[]): CatalogRecord[] {
  const byId = new Map(records.map((r) => [r.id, r]));
  const additions = new Map<string, Compatibility[]>();

  for (const source of records) {
    for (const edge of recordEdges(source)) {
      if (!SYMMETRIC_RELATIONS.has(edge.relation)) continue;
      if (edge.target_id === source.id) continue;
      const target = byId.get(edge.target_id);
      if (!target) continue;
      const existingOnTarget = recordEdges(target);
      const pendingOnTarget = additions.get(target.id) ?? [];
      const alreadyPresent =
        existingOnTarget.some((e) => e.target_id === source.id && e.relation === edge.relation) ||
        pendingOnTarget.some((e) => e.target_id === source.id && e.relation === edge.relation);
      if (alreadyPresent) continue;

      const reversed: Compatibility = {
        target_id: source.id,
        relation: edge.relation,
        source_version_range: edge.target_version_range ?? null,
        target_version_range: edge.source_version_range ?? null,
        version_constraint: edge.target_version_range ?? edge.source_version_range ?? null,
        conditions: edge.conditions ?? null,
        status: edge.status,
        // Source-local evidence IDs live on `source.evidence[]`, not `target.evidence[]`.
        evidence_ids: [],
      };
      additions.set(target.id, [...pendingOnTarget, reversed]);
    }
  }

  if (additions.size === 0) return records;

  return records.map((rec) => {
    const extra = additions.get(rec.id);
    if (!extra || extra.length === 0) return rec;
    return {
      ...rec,
      relationships: [...(rec.relationships ?? []), ...extra],
      profile: {
        ...rec.profile,
        compatibility: [...(rec.profile?.compatibility ?? []), ...extra],
      },
    };
  });
}
