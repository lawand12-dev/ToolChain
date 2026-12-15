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
  "verification.status",
  "verification.last_verified_at",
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
  database_engine: ["spec.data_model", "spec.acid", "spec.deployment_models", "lock_in.level"],
  framework: [
    "versions.recommended_version",
    "versions.lts",
    "security.execution_model",
    "lock_in.level",
  ],
  runtime_toolchain: ["lock_in.level"],
  library: ["versions.recommended_version", "versions.lts", "security.execution_model"],
  cloud_service: [
    "pricing.summary",
    "pricing.tiers",
    "spec.free_tier_limits",
    "security.execution_model",
    "security.permissions_required",
    "lock_in.level",
  ],
};

/** Dimension catalog for validation messages in callers. */
export const COMPARE_DIMENSION_CATALOG = {
  defaults: [...DEFAULT_DIMENSIONS],
  kind_extras: KIND_EXTRA_DIMENSIONS,
} as const;

function kindExtras(kind: string): string[] {
  return Object.hasOwn(KIND_EXTRA_DIMENSIONS, kind)
    ? (KIND_EXTRA_DIMENSIONS[kind as keyof typeof KIND_EXTRA_DIMENSIONS] ?? [])
    : [];
}

function autoDimensionsFor(selected: CatalogRecord[]): string[] {
  const dims = new Set<string>(DEFAULT_DIMENSIONS);
  for (const record of selected) {
    for (const d of kindExtras(record.kind)) dims.add(d);
  }
  return [...dims];
}

function defaultDimensionsFor(selected: CatalogRecord[]): string[] {
  const uniqueKinds = new Set(selected.map((r) => r.kind));
  if (uniqueKinds.size === 1) {
    const onlyKind = [...uniqueKinds][0] ?? "";
    const extra = Object.hasOwn(KIND_EXTRA_DIMENSIONS, onlyKind)
      ? KIND_EXTRA_DIMENSIONS[onlyKind as keyof typeof KIND_EXTRA_DIMENSIONS]
      : undefined;
    if (extra) return [...DEFAULT_DIMENSIONS, ...extra];
  }
  return [...DEFAULT_DIMENSIONS];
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
  const resolvedDimensions = dimensions
    ? [...new Set(dimensions.flatMap((d) => (d === "auto" ? autoDimensionsFor(selected) : [d])))]
    : defaultDimensionsFor(selected);
  return {
    ids: selected.map((r) => r.id),
    records: selected,
    dimensions: resolvedDimensions,
  };
}
