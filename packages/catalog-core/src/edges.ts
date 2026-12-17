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
  let result: Compatibility[];
  if (relationships.length === 0) {
    result = [...compatibility];
  } else if (compatibility.length > 4) {
    const compatByKey = new Map<string, Compatibility>();
    for (const candidate of compatibility) {
      const key = `${candidate.target_id}\0${candidate.relation}`;
      if (!compatByKey.has(key)) compatByKey.set(key, candidate);
    }
    result = relationships.map((edge) => {
      const legacy = compatByKey.get(`${edge.target_id}\0${edge.relation}`);
      return {
        ...edge,
        version_constraint: edge.version_constraint ?? legacy?.version_constraint ?? null,
      };
    });
  } else {
    result = relationships.map((edge) => {
      const legacy = compatibility.find(
        (candidate) =>
          candidate.target_id === edge.target_id && candidate.relation === edge.relation,
      );
      return {
        ...edge,
        version_constraint: edge.version_constraint ?? legacy?.version_constraint ?? null,
      };
    });
  }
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
  const existingKeysById = new Map<string, Set<string>>();
  const additions = new Map<string, Compatibility[]>();

  const keysFor = (rec: CatalogRecord): Set<string> => {
    let set = existingKeysById.get(rec.id);
    if (!set) {
      set = new Set<string>();
      for (const e of recordEdges(rec)) set.add(`${e.target_id}\0${e.relation}`);
      existingKeysById.set(rec.id, set);
    }
    return set;
  };

  for (const source of records) {
    for (const edge of recordEdges(source)) {
      if (!SYMMETRIC_RELATIONS.has(edge.relation)) continue;
      if (edge.target_id === source.id) continue;
      const target = byId.get(edge.target_id);
      if (!target) continue;
      const targetKeys = keysFor(target);
      const revKey = `${source.id}\0${edge.relation}`;
      if (targetKeys.has(revKey)) continue;
      targetKeys.add(revKey);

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
      const list = additions.get(target.id);
      if (list) list.push(reversed);
      else additions.set(target.id, [reversed]);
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

const MCP_CLIENT_SLUGS = new Set([
  "cursor",
  "claude-code",
  "windsurf",
  "zed",
  "vscode",
  "opencode",
  "codex",
  "cline",
  "roo-code",
  "continue",
  "aider",
  "github-copilot",
]);

function mcpBaseSlug(id: string): string {
  const raw = id.includes(":") ? (id.split(":")[1] ?? "") : id;
  return raw
    .replace(/-mcp-server$/, "")
    .replace(/-mcp$/, "")
    .replace(/^mcp-/, "")
    .replace(/-server$/, "");
}

/**
 * Deterministically derive `controlled_by_mcp` edges and `agent_access.mcp_server_id`
 * by matching canonical `mcp:*` records to their corresponding target tool by exact
 * normalized slug (excluding MCP host clients). Never overwrites authored fields.
 */
export function deriveMcpControlLinks(records: CatalogRecord[]): CatalogRecord[] {
  const nonMcpBySlug = new Map<string, CatalogRecord>();
  for (const rec of records) {
    if (rec.kind === "mcp_server" || rec.id.startsWith("mcp:")) continue;
    const slug = rec.id.includes(":") ? (rec.id.split(":")[1] ?? "") : rec.id;
    if (!slug || MCP_CLIENT_SLUGS.has(slug)) continue;
    if (!nonMcpBySlug.has(slug)) nonMcpBySlug.set(slug, rec);
  }

  const mcpForTarget = new Map<string, CatalogRecord>();
  for (const rec of records) {
    if (rec.kind !== "mcp_server" && !rec.id.startsWith("mcp:")) continue;
    const base = mcpBaseSlug(rec.id);
    if (!base || MCP_CLIENT_SLUGS.has(base)) continue;
    const target = nonMcpBySlug.get(base);
    if (target && !mcpForTarget.has(target.id)) {
      mcpForTarget.set(target.id, rec);
    }
  }

  if (mcpForTarget.size === 0) return records;

  return records.map((rec) => {
    const mcp = mcpForTarget.get(rec.id);
    if (!mcp) return rec;
    const existingEdges = recordEdges(rec);
    const hasEdge = existingEdges.some(
      (e) => e.relation === "controlled_by_mcp" && e.target_id === mcp.id,
    );
    const edge: Compatibility = {
      target_id: mcp.id,
      relation: "controlled_by_mcp",
      status: "verified",
      version_constraint: null,
      conditions: "Matched canonical catalog MCP server record by slug",
      evidence_ids: [],
    };
    const nextRelationships = hasEdge ? rec.relationships : [...(rec.relationships ?? []), edge];
    const nextCompat = hasEdge
      ? rec.profile?.compatibility
      : [...(rec.profile?.compatibility ?? []), edge];
    const existingAccess = rec.agent_access;
    const nextAccess = existingAccess?.mcp_server_id
      ? existingAccess
      : {
          ...(existingAccess ?? {}),
          mcp_server_id: mcp.id,
          mcp_official: existingAccess?.mcp_official ?? null,
        };
    return {
      ...rec,
      agent_access: nextAccess,
      ...(nextRelationships ? { relationships: nextRelationships } : {}),
      profile: {
        ...rec.profile,
        ...(nextCompat ? { compatibility: nextCompat } : {}),
      },
    };
  });
}
