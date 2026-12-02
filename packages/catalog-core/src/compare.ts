import type { CatalogRecord, CompareResult } from "./types.js";

const DEFAULT_DIMENSIONS = [
  "name",
  "kind",
  "primary_category",
  "categories",
  "summary",
  "versions.latest_stable",
  "license.spdx",
  "pricing.model",
  "lifecycle.status",
  "profile.languages",
  "profile.runtime",
  "profile.platforms",
  "profile.transports",
  "profile.unknowns",
];

const KIND_EXTRA_DIMENSIONS: Record<string, string[]> = {
  mcp_server: ["spec.transports", "spec.read_only", "spec.auth_methods", "spec.blast_radius"],
  agent_skill: [
    "spec.spec_standard",
    "spec.compatible_agents",
    "spec.has_executable_scripts",
    "spec.allowed_tools",
  ],
  database_engine: ["spec.data_model", "spec.acid", "spec.deployment_models"],
  framework: ["versions.recommended_version", "versions.lts", "security.execution_model"],
  library: ["versions.recommended_version", "versions.lts", "security.execution_model"],
  cloud_service: ["pricing.summary", "security.execution_model", "security.permissions_required"],
};

function defaultDimensionsFor(selected: CatalogRecord[]): string[] {
  const uniqueKinds = new Set(selected.map((r) => r.kind));
  if (uniqueKinds.size === 1) {
    const onlyKind = [...uniqueKinds][0] ?? "";
    const extra = KIND_EXTRA_DIMENSIONS[onlyKind];
    if (extra) return [...DEFAULT_DIMENSIONS, ...extra];
  }
  return DEFAULT_DIMENSIONS;
}

/** Compare up to 5 known candidates with kind-aware factual dimensions. Never crowns a winner. */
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
    dimensions: dimensions ?? defaultDimensionsFor(selected),
  };
}
