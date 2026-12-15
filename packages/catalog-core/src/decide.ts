/**
 * Deterministic decision helpers for agents: stack selection under stated
 * constraints, and a compact upgrade plan for an installed version.
 *
 * Both are pure functions over canonical records. They never call an LLM and
 * never declare a universal winner: a selected stack is a deterministic
 * recommendation for the supplied constraints, with rejected candidates and
 * the reason they lost, plus explicit unknowns.
 */
import type { CatalogRecord, CollectionManifest } from "@toolchain-run/catalog-schema/types";
import type { BlueprintCandidate, BlueprintRequest, ProjectBlueprint } from "./blueprint.js";
import { prepareProjectBlueprint } from "./blueprint.js";
import { recordEdges } from "./edges.js";
import { checkVersionStatus } from "./version.js";

export type StackRejection = {
  layer: string;
  id: string;
  name: string;
  reason: string;
};

export type SelectedStack = {
  thin_coverage?: { id: string; subcategory: string | null; records_in_subcategory: number }[];
  selected: {
    layer: string;
    label?: string;
    id: string;
    name: string;
    latest_stable: string | null;
    recommended_version: string | null;
    license_spdx: string | null;
    why_matched: string;
    tradeoff: string | null;
    guidance: string[];
  }[];
  rejected: StackRejection[];
  rejected_omitted?: number;
  unresolved: { layer: string; reason: string }[];
  matched_collections: string[];
  security: {
    resource_id: string;
    execution_model: string;
    permissions_required: string[];
  }[];
  unknowns: string[];
  unknowns_omitted?: number;
  revisit_triggers: string[];
  note: string;
};

/** Deterministic revisit triggers derived from record facts (never invented). */
export function revisitTriggersFor(records: CatalogRecord[]): string[] {
  const triggers: string[] = [];
  for (const r of records) {
    if (["deprecated", "unavailable", "disputed"].includes(r.lifecycle.status)) {
      triggers.push(`${r.name} (${r.id}) is ${r.lifecycle.status}; revisit before adopting.`);
    }
    const eolMajors = (r.versions?.tracked_majors ?? [])
      .filter((m) => m.status === "eol")
      .map((m) => m.major);
    if (eolMajors.length > 0) {
      triggers.push(
        `EOL major(s) ${eolMajors.join(", ")} exist for ${r.name}; confirm nothing is pinned to them.`,
      );
    }
    const vStatus = r.verification?.status;
    if (vStatus && vStatus !== "verified") {
      triggers.push(
        `Verification for ${r.name} is ${vStatus} (last verified ${r.verification?.last_verified_at ?? "unknown"}); re-check before committing.`,
      );
    }
    const model = r.pricing?.model;
    if (
      model &&
      ["paid", "usage_based", "freemium", "enterprise"].includes(model) &&
      !(r.pricing?.tiers && r.pricing.tiers.length > 0)
    ) {
      triggers.push(
        `Pricing tiers unknown for ${r.name}; confirm current pricing before committing.`,
      );
    }
    if (triggers.length >= 10) break;
  }
  return triggers.slice(0, 10);
}

/**
 * Deterministically pick one candidate per architecture layer.
 *
 * `brief` (default) keeps one rejected alternative per layer, only the
 * permission-bearing security notes for selected tools, and five unknowns.
 * `full` keeps up to two rejected alternatives per layer (the omitted count
 * is reported) and every unknown the blueprint produced.
 */
export function selectStack(
  records: CatalogRecord[],
  collections: CollectionManifest[],
  request: BlueprintRequest,
  opts: { detail?: "brief" | "full" } = {},
): SelectedStack {
  const detail = opts.detail ?? "brief";
  const blueprint: ProjectBlueprint = prepareProjectBlueprint(records, collections, {
    ...request,
    max_candidates_per_layer: request.max_candidates_per_layer ?? 3,
    include_skills: request.include_skills ?? true,
    include_mcp: request.include_mcp ?? true,
  });

  const guidanceFor = (candidate: BlueprintCandidate): string[] => {
    const guidance: string[] = [];
    const avoid = candidate.avoid_when[0];
    if (avoid) guidance.push(`Avoid when: ${avoid}`);
    if (detail === "full" && candidate.security_notes) {
      guidance.push(`Security: ${candidate.security_notes}`);
    }
    return guidance;
  };

  const selected: SelectedStack["selected"] = [];
  const rejected: StackRejection[] = [];
  const unresolved: SelectedStack["unresolved"] = [];
  let rejectedOmitted = 0;

  for (const layer of blueprint.layers) {
    const [first, ...rest] = layer.candidates;
    if (!first) {
      unresolved.push({
        layer: layer.label,
        reason:
          layer.unresolved_decision ?? "No verified candidate matched the stated constraints.",
      });
      continue;
    }
    selected.push({
      layer: layer.label,
      label: detail === "full" ? layer.purpose : undefined,
      id: first.id,
      name: first.name,
      latest_stable: first.latest_stable,
      recommended_version: first.recommended_version,
      license_spdx: first.license_spdx,
      why_matched: first.why_matched[0] ?? "Matched the stated requirements.",
      tradeoff: first.tradeoffs[0] ?? first.avoid_when[0] ?? null,
      guidance: guidanceFor(first),
    });
    const kept = rest.slice(0, detail === "brief" ? 1 : 2);
    rejectedOmitted += rest.length - kept.length;
    for (const candidate of kept) {
      rejected.push({
        layer: layer.label,
        id: candidate.id,
        name: candidate.name,
        reason:
          candidate.avoid_when[0] ??
          candidate.tradeoffs[0] ??
          "Lower deterministic fit for the stated constraints than the selected candidate.",
      });
    }
  }

  for (const [scope, candidates] of [
    ["agents", blueprint.agent_skills],
    ["mcp", blueprint.mcp_servers],
  ] as const) {
    const first = candidates[0];
    if (!first) continue;
    selected.push({
      layer: scope === "agents" ? "Agent Skill" : "MCP Server",
      label: scope === "agents" ? "Agent capability" : "Tool integration",
      id: first.id,
      name: first.name,
      latest_stable: first.latest_stable,
      recommended_version: first.recommended_version,
      license_spdx: first.license_spdx,
      why_matched: first.why_matched[0] ?? "Matched the stated requirements.",
      tradeoff: first.tradeoffs[0] ?? first.avoid_when[0] ?? null,
      guidance: guidanceFor(first),
    });
  }

  const unknowns = [...blueprint.unresolved_decisions];
  for (const candidate of blueprint.layers.flatMap((layer) => layer.candidates)) {
    for (const unknown of candidate.unknowns) {
      if (unknowns.length >= 8) break;
      if (!unknowns.includes(unknown)) unknowns.push(unknown);
    }
  }

  const selectedIds = new Set(selected.map((item) => item.id));
  const security = blueprint.security_and_permissions
    .filter((item) => detail === "full" || selectedIds.has(item.resource_id))
    .map((item) => ({
      resource_id: item.resource_id,
      execution_model: item.execution_model,
      permissions_required: item.permissions_required,
    }))
    .filter((item) => detail === "full" || item.permissions_required.length > 0);

  const unknownCap = detail === "brief" ? 5 : 8;

  const subcategoryCounts = new Map<string, number>();
  for (const record of records) {
    if (record.subcategory) {
      subcategoryCounts.set(
        record.subcategory,
        (subcategoryCounts.get(record.subcategory) ?? 0) + 1,
      );
    }
  }
  const thin = selected.flatMap((item) => {
    const record = records.find((candidate) => candidate.id === item.id);
    const subcategory = record?.subcategory ?? null;
    const count = subcategory ? (subcategoryCounts.get(subcategory) ?? 1) : 1;
    return count > 1 ? [] : [{ id: item.id, subcategory, records_in_subcategory: count }];
  });

  return {
    selected,
    rejected,
    ...(rejectedOmitted > 0 ? { rejected_omitted: rejectedOmitted } : {}),
    unresolved,
    matched_collections: blueprint.matched_collections.map((collection) => collection.slug),
    security,
    ...(thin.length > 0 ? { thin_coverage: thin } : {}),
    unknowns: unknowns.slice(0, unknownCap),
    ...(unknowns.length > unknownCap ? { unknowns_omitted: unknowns.length - unknownCap } : {}),
    revisit_triggers: revisitTriggersFor(
      records.filter((candidate) => selected.some((s) => s.id === candidate.id)),
    ),
    note: "Deterministic selection for the stated constraints, not a universal winner. Review trade-offs and unknowns before installing.",
  };
}

export type UpgradePlan = {
  resource_id: string;
  name: string;
  scheme: string;
  from: string;
  to: string | null;
  installed_status: string | null;
  upgrade_recommended: boolean;
  latest_stable: string | null;
  recommended_version: string | null;
  advisory: string;
  steps: { order: number; action: string; url: string | null }[];
  breaking_changes: {
    applies_to_major: string;
    status: string;
    migration_url: string | null;
    body: string;
  }[];
  recheck_edges: {
    target_id: string;
    relation: string;
    version_range: string | null;
  }[];
  docs_url: string | null;
  unknowns: string[];
  last_verified_at: string;
};

const MAX_SNAPSHOT_CHARS = 600;

/**
 * Build a compact, ordered upgrade plan for one installed version.
 * `to` is optional; without it the target is the recommended or latest stable.
 */
export function buildUpgradePlan(
  records: CatalogRecord[],
  id: string,
  opts: { from: string; to?: string | null },
): UpgradePlan | null {
  const record = records.find((candidate) => candidate.id === id);
  if (!record) return null;

  const status = checkVersionStatus(record, opts.from);
  const target = opts.to?.trim() || status.recommended_version || status.latest_stable;
  const snapshots = record._version_snapshots ?? [];
  const relevant = snapshots
    .filter((snapshot) => snapshot.applies_to_major === status.installed_major)
    .slice(0, 2)
    .map((snapshot) => ({
      applies_to_major: snapshot.applies_to_major,
      status: snapshot.status,
      migration_url: snapshot.migration_url ?? null,
      body: snapshot.body.slice(0, MAX_SNAPSHOT_CHARS),
    }));

  const steps: UpgradePlan["steps"] = [];
  const push = (action: string, url: string | null = null) => {
    steps.push({ order: steps.length + 1, action, url });
  };

  if (status.installed_status === "eol" || status.installed_status === "maintenance") {
    push(
      `Plan the move off ${status.installed_version}: this major is ${status.installed_status}.`,
      status.migration_url,
    );
  } else if (status.upgrade_recommended) {
    push(
      `Upgrade from ${status.installed_version} to ${target ?? "the latest stable release"}.`,
      status.migration_url,
    );
  } else {
    push(
      `No forced upgrade. Confirm the pinned version ${status.installed_version} is still supported.`,
      status.docs_url,
    );
  }
  if (relevant.length > 0) {
    push(
      "Read the tracked breaking-change notes for this major before editing code.",
      relevant[0]?.migration_url ?? null,
    );
  }
  push(
    "Re-run the test suite and verify the dependencies listed below still satisfy their version ranges.",
  );
  push("Record the pinned version and the verification date in the project manifest.");

  const recheck = recordEdges(record)
    .filter((edge) => edge.version_constraint || edge.target_version_range)
    .slice(0, 10)
    .map((edge) => ({
      target_id: edge.target_id,
      relation: edge.relation,
      version_range: edge.version_constraint ?? edge.target_version_range ?? null,
    }));

  return {
    resource_id: record.id,
    name: record.name,
    scheme: status.scheme,
    from: opts.from,
    to: target,
    installed_status: status.installed_status,
    upgrade_recommended: status.upgrade_recommended,
    latest_stable: status.latest_stable,
    recommended_version: status.recommended_version,
    advisory: status.advisory,
    steps,
    breaking_changes: relevant,
    recheck_edges: recheck,
    docs_url: status.docs_url,
    unknowns: [
      ...(record.unknowns ?? []),
      ...(relevant.length === 0
        ? [
            "No tracked breaking-change snapshot exists for this major; consult the official changelog.",
          ]
        : []),
    ].slice(0, 6),
    last_verified_at: status.last_verified_at,
  };
}
