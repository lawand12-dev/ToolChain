/**
 * Compatibility graph integrity.
 *
 * The graph is hand-authored, so it drifts: an edge can point at a renamed
 * record, lose its evidence, or contradict another edge. These checks are
 * cheap, deterministic, and reported instead of silently trusted.
 */
import type { CatalogRecord, Relation } from "@toolchain-run/catalog-schema/types";
import { recordEdges } from "./edges.js";

const RECIPROCAL: Relation[] = [
  "works_with",
  "alternative_to",
  "integrates_with",
  "incompatible_with",
];
const POSITIVE: Relation[] = ["works_with", "integrates_with", "requires", "alternative_to"];

export type GraphEdge = {
  source_id: string;
  target_id: string;
  relation: Relation;
  status: string;
  evidence_ids: string[];
};

export type GraphConflict = {
  a: string;
  b: string;
  relations: Relation[];
};

export type GraphHealth = {
  records: number;
  edges: number;
  by_relation: Record<string, number>;
  by_status: Record<string, number>;
  dangling: GraphEdge[];
  one_way: GraphEdge[];
  without_evidence: GraphEdge[];
  duplicates: GraphEdge[];
  conflicts: GraphConflict[];
};

function allEdges(records: CatalogRecord[]): GraphEdge[] {
  return records.flatMap((record) =>
    recordEdges(record).map((edge) => ({
      source_id: record.id,
      target_id: edge.target_id,
      relation: edge.relation,
      status: edge.status,
      evidence_ids: edge.evidence_ids ?? [],
    })),
  );
}

function count(values: string[]): Record<string, number> {
  const out: Record<string, number> = Object.create(null);
  for (const value of values) out[value] = (out[value] ?? 0) + 1;
  return out;
}

/** Collect every conflict pair involving `id`, in either direction. */
export function conflictsFor(records: CatalogRecord[], id: string): GraphConflict[] {
  return graphHealth(records).conflicts.filter(
    (conflict) => conflict.a === id || conflict.b === id,
  );
}

/** Report structural problems across the whole compatibility graph. */
export function graphHealth(records: CatalogRecord[]): GraphHealth {
  const edges = allEdges(records);
  const known = new Set(records.map((record) => record.id));
  const key = (edge: GraphEdge) => `${edge.source_id}|${edge.target_id}|${edge.relation}`;
  const keys = new Set(edges.map(key));
  const seen = new Set<string>();

  const dangling = edges.filter((edge) => !known.has(edge.target_id));
  const oneWay = edges.filter(
    (edge) =>
      RECIPROCAL.includes(edge.relation) &&
      !keys.has(`${edge.target_id}|${edge.source_id}|${edge.relation}`),
  );
  const withoutEvidence = edges.filter((edge) => edge.evidence_ids.length === 0);

  const duplicates: GraphEdge[] = [];
  for (const edge of edges) {
    const id = key(edge);
    if (seen.has(id)) duplicates.push(edge);
    seen.add(id);
  }

  const pairs = new Map<string, { a: string; b: string; relations: Set<Relation> }>();
  for (const edge of edges) {
    const [a, b] = [edge.source_id, edge.target_id].sort() as [string, string];
    const pair = pairs.get(`${a}|${b}`) ?? { a, b, relations: new Set<Relation>() };
    pair.relations.add(edge.relation);
    pairs.set(`${a}|${b}`, pair);
  }
  const conflicts: GraphConflict[] = [];
  for (const pair of pairs.values()) {
    const relations = [...pair.relations];
    if (
      relations.includes("incompatible_with") &&
      relations.some((relation) => POSITIVE.includes(relation))
    ) {
      conflicts.push({ a: pair.a, b: pair.b, relations: relations.sort() });
    }
  }

  return {
    records: records.length,
    edges: edges.length,
    by_relation: count(edges.map((edge) => edge.relation)),
    by_status: count(edges.map((edge) => edge.status)),
    dangling,
    one_way: oneWay,
    without_evidence: withoutEvidence,
    duplicates,
    conflicts,
  };
}
