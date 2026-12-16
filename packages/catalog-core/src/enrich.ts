/**
 * Deterministic build-time enrichment for canonical catalog records.
 *
 * Populates derived structural fields (`target_ecosystems`, `manifest_file`),
 * canonical `controlled_by_mcp` links, symmetric reverse edges, and optional
 * version-scoped OSV security advisories without mutating inputs or
 * overwriting hand-authored values.
 */
import type {
  AiCodingFit,
  CatalogRecord,
  Compatibility,
  RuntimeTarget,
} from "@toolchain-run/catalog-schema/types";
import { inferManifestFile, inferRecordEcosystems } from "./ecosystems.js";
import { deriveMcpControlLinks, materializeSymmetricEdges, recordEdges } from "./edges.js";

export type CatalogAdvisory = NonNullable<
  NonNullable<CatalogRecord["security"]>["advisories"]
>[number];

export type OsvHydrationRecord = {
  ecosystem: string;
  package_name: string;
  version: string;
  checked_at: string;
  advisories: CatalogAdvisory[];
};

export type OsvAdvisoryIndex = {
  schema_version?: string;
  generated_at?: string;
  records: Record<string, OsvHydrationRecord>;
};

export type TrapIntelligenceEntry = {
  source_url: string;
  runtime_targets?: RuntimeTarget[];
  requires_native_build?: boolean;
  ai_coding_fit?: AiCodingFit;
  incompatible_with?: { target_id: string; conditions?: string }[];
};

export type TrapIntelligenceIndex = {
  schema_version?: string;
  observed_at?: string;
  records: Record<string, TrapIntelligenceEntry>;
};

export type McpHealthEntry = {
  remote_url: string;
  health_status: "healthy" | "degraded" | "broken" | "auth_gated_untested" | "unknown";
  auth_required: boolean | null;
  verification_method: "static_only" | "handshake_only" | "live_tool_call";
  last_health_check_at: string;
  approved_definition_hash?: string | null;
  tool_count?: number | null;
  latency_ms?: number | null;
};

export type McpHealthIndex = {
  schema_version?: string;
  generated_at?: string;
  records: Record<string, McpHealthEntry>;
};

export type EnrichOptions = {
  osvIndex?: OsvAdvisoryIndex | null;
  trapIndex?: TrapIntelligenceIndex | null;
  mcpHealthIndex?: McpHealthIndex | null;
};

/**
 * Enrich records deterministically at build time.
 * Safe to run offline when optional indexes are omitted.
 */
export function enrichCatalogRecords(
  records: CatalogRecord[],
  opts: EnrichOptions = {},
): CatalogRecord[] {
  const osvRecords = opts.osvIndex?.records ?? {};
  const trapRecords = opts.trapIndex?.records ?? {};
  const healthRecords = opts.mcpHealthIndex?.records ?? {};
  const validIds = new Set(records.map((r) => r.id));
  const existingPairs = new Set<string>();
  for (const r of records) {
    for (const e of recordEdges(r)) {
      existingPairs.add(`${r.id}\0${e.target_id}`);
      existingPairs.add(`${e.target_id}\0${r.id}`);
    }
  }

  const withDerived = records.map((rec) => {
    const targetEcosystems =
      rec.target_ecosystems && rec.target_ecosystems.length > 0
        ? rec.target_ecosystems
        : inferRecordEcosystems(rec);
    const manifestFile = rec.manifest_file ?? inferManifestFile(rec) ?? undefined;

    let nextSecurity = rec.security;
    const osv = osvRecords[rec.id];
    if (osv) {
      const existingAdvisories = rec.security?.advisories ?? [];
      const existingIds = new Set(existingAdvisories.map((a) => a.id));
      const merged = [
        ...existingAdvisories,
        ...osv.advisories.filter((a) => !existingIds.has(a.id)),
      ];
      const existingChecked = rec.security?.advisories_checked_at ?? "";
      const checkedAt =
        osv.checked_at.localeCompare(existingChecked) >= 0 ? osv.checked_at : existingChecked;
      nextSecurity = {
        ...(rec.security ?? {}),
        advisories: merged,
        advisories_checked_at: checkedAt || osv.checked_at,
      };
    }

    const trap = trapRecords[rec.id];
    let nextRuntimeTargets = rec.runtime_targets;
    let nextAiCodingFit = rec.ai_coding_fit;
    let nextRelationships = rec.relationships;
    let nextCompat = rec.profile?.compatibility;

    if (trap) {
      if (!nextRuntimeTargets?.length && trap.runtime_targets?.length) {
        nextRuntimeTargets = [...trap.runtime_targets];
      }
      if (!nextAiCodingFit && trap.ai_coding_fit) {
        nextAiCodingFit = { ...trap.ai_coding_fit };
      }
      if (
        trap.requires_native_build !== undefined &&
        nextSecurity?.requires_native_build === undefined
      ) {
        nextSecurity = {
          ...(nextSecurity ?? {}),
          requires_native_build: trap.requires_native_build,
        };
      }
      if (trap.incompatible_with?.length) {
        const added: Compatibility[] = [];
        for (const inc of trap.incompatible_with) {
          if (!validIds.has(inc.target_id) || inc.target_id === rec.id) continue;
          const pairKey = `${rec.id}\0${inc.target_id}`;
          if (existingPairs.has(pairKey)) continue;
          existingPairs.add(pairKey);
          existingPairs.add(`${inc.target_id}\0${rec.id}`);
          added.push({
            target_id: inc.target_id,
            relation: "incompatible_with",
            status: "verified",
            version_constraint: null,
            conditions: inc.conditions ?? null,
            evidence_ids: [],
          });
        }
        if (added.length > 0) {
          nextRelationships = [...(nextRelationships ?? []), ...added];
          nextCompat = [...(nextCompat ?? []), ...added];
        }
      }
    }

    let nextSpec = rec.spec;
    const health = healthRecords[rec.id];
    if (health) {
      nextSpec = {
        ...(rec.spec ?? {}),
        remote_url: (rec.spec?.["remote_url"] as string | undefined) ?? health.remote_url,
        health_status: health.health_status,
        auth_required: health.auth_required,
        verification_method: health.verification_method,
        last_health_check_at: health.last_health_check_at,
        ...(health.approved_definition_hash
          ? { approved_definition_hash: health.approved_definition_hash }
          : {}),
        ...(health.tool_count !== undefined ? { live_tool_count: health.tool_count } : {}),
        ...(health.latency_ms !== undefined ? { live_latency_ms: health.latency_ms } : {}),
      };
    }

    return {
      ...rec,
      target_ecosystems: targetEcosystems,
      ...(manifestFile ? { manifest_file: manifestFile } : {}),
      ...(nextRuntimeTargets ? { runtime_targets: nextRuntimeTargets } : {}),
      ...(nextAiCodingFit ? { ai_coding_fit: nextAiCodingFit } : {}),
      ...(nextSecurity ? { security: nextSecurity } : {}),
      ...(nextSpec ? { spec: nextSpec } : {}),
      ...(nextRelationships ? { relationships: nextRelationships } : {}),
      ...(nextCompat
        ? {
            profile: {
              ...rec.profile,
              compatibility: nextCompat,
            },
          }
        : {}),
    };
  });

  const withMcp = deriveMcpControlLinks(withDerived);
  return materializeSymmetricEdges(withMcp);
}
