/**
 * One-call deterministic agent preflight (`preflightTask`).
 *
 * Collapses the 3-4 sequential round-trips agents typically pay before writing
 * code (audit -> select -> pin -> compat -> docs handoff) into one bounded
 * deterministic payload (<20 ms, ~600-1,200 tokens).
 */
import type {
  CatalogRecord,
  CollectionManifest,
  PlaybookRecord,
} from "@toolchain-run/catalog-schema/types";
import { auditProjectManifests, type ManifestInput } from "./audit.js";
import { selectStack } from "./decide.js";
import { matchesEcosystem, normalizeEcosystemSlug } from "./ecosystems.js";
import { recordEdges } from "./edges.js";
import type { LicensePolicy } from "./firewall.js";
import { detectStackConflicts, type StackConflict } from "./impact.js";
import { neverUseFor, pinFor } from "./pin.js";
import type { RepoPolicy } from "./policy.js";

export type PreflightRequest = {
  task: string;
  ecosystem?: string;
  runtime_target?: string;
  languages?: string[];
  license_policy?: LicensePolicy;
  max_cvss_block?: number;
  stack_ids?: string[];
  manifests?: ManifestInput[];
  policy?: RepoPolicy;
  max_candidates?: number;
};

export type PreflightPinCard = {
  id: string;
  name: string;
  layer: string;
  pinned_version: string | null;
  license_spdx: string | null;
  status: "pass" | "block" | "unknown";
  manifest_snippet: string | null;
  context7_id: string | null;
  docs_url: string | null;
  mcp_server_id: string | null;
};

export type PreflightTrap = {
  resource_id: string;
  name: string;
  trap: string;
  runtime_targets?: string[];
};

export type PreflightResult = {
  task: string;
  ecosystem: string | null;
  runtime_target: string | null;
  manifest_findings: {
    eol_count: number;
    advisory_count: number;
    license_alert_count: number;
    conflict_count: number;
    eol_or_outdated: unknown[];
    license_alerts: unknown[];
    advisory_findings: unknown[];
  } | null;
  recommended_pins: PreflightPinCard[];
  stack_conflicts: StackConflict[];
  hallucination_traps: PreflightTrap[];
  never_use: { id: string; name: string; reason_codes: string[] }[];
  playbooks: { slug: string; title: string; summary: string }[];
  docs_handoff: {
    id: string;
    context7_id: string;
    version: string | null;
    docs_url: string | null;
  }[];
  unknowns: string[];
};

/**
 * Compile a single-call deterministic preflight brief for an agent task.
 */
export function preflightTask(
  records: CatalogRecord[],
  collections: CollectionManifest[],
  playbooks: PlaybookRecord[],
  request: PreflightRequest,
): PreflightResult {
  const byId = new Map(records.map((r) => [r.id, r]));
  const ecosystem = normalizeEcosystemSlug(request.ecosystem ?? request.policy?.ecosystem) ?? null;
  const runtimeTarget = request.runtime_target ?? request.policy?.runtime_target ?? null;
  const licensePolicy: LicensePolicy =
    request.license_policy ?? request.policy?.license_policy ?? "no-copyleft";
  const maxCvssBlock = request.max_cvss_block ?? request.policy?.max_cvss_block ?? 9.0;
  const maxCandidates = Math.max(1, Math.min(12, Math.trunc(request.max_candidates ?? 6)));

  // 1. Optional manifest audit (problems only)
  let manifestFindings: PreflightResult["manifest_findings"] = null;
  const auditedIds: string[] = [];
  const matchedPlaybookSlugs = new Set<string>();
  if (request.manifests && request.manifests.length > 0) {
    const report = auditProjectManifests(records, playbooks, request.manifests, {
      policy: request.policy,
    });
    for (const dep of report.resolved_dependencies) {
      if (dep.resource_id) auditedIds.push(dep.resource_id);
    }
    for (const pb of report.recommended_playbooks) {
      matchedPlaybookSlugs.add(pb.slug);
    }
    manifestFindings = {
      eol_count: report.eol_or_outdated.length,
      advisory_count: report.advisory_findings.length,
      license_alert_count: report.license_alerts.length,
      conflict_count: report.stack_conflicts.length,
      eol_or_outdated: report.eol_or_outdated.slice(0, 8),
      license_alerts: report.license_alerts.slice(0, 8),
      advisory_findings: report.advisory_findings.slice(0, 8),
    };
  }

  // 2. Deterministic stack selection for the task
  const pool = ecosystem ? records.filter((r) => matchesEcosystem(r, ecosystem)) : records;
  const languages = request.languages ?? (ecosystem ? [ecosystem] : undefined);
  const selected = selectStack(pool, collections, {
    description: request.task,
    languages,
    existing_stack: [...new Set([...(request.stack_ids ?? []), ...auditedIds])],
    constraints: licensePolicy === "permissive-only" ? ["permissive-only"] : undefined,
  });

  // 3. Pin shortlisted candidates (selected layers + explicitly passed stack_ids)
  const chosenPairs: { id: string; layer: string }[] = [];
  const seenIds = new Set<string>();
  for (const cand of selected.selected) {
    if (!seenIds.has(cand.id) && chosenPairs.length < maxCandidates) {
      seenIds.add(cand.id);
      chosenPairs.push({ id: cand.id, layer: cand.layer });
    }
  }
  for (const id of [...(request.stack_ids ?? []), ...auditedIds]) {
    if (byId.has(id) && !seenIds.has(id) && chosenPairs.length < maxCandidates) {
      seenIds.add(id);
      chosenPairs.push({ id, layer: byId.get(id)?.subcategory ?? "existing" });
    }
  }

  const recommendedPins: PreflightPinCard[] = [];
  const docsHandoff: PreflightResult["docs_handoff"] = [];
  const hallucinationTraps: PreflightTrap[] = [];
  const unknowns: string[] = [...selected.unknowns.slice(0, 4)];

  for (const { id, layer } of chosenPairs) {
    const rec = byId.get(id);
    if (!rec) continue;
    const pin = pinFor([rec], {
      id: rec.id,
      licensePolicy,
      maxCvssBlock,
      rangeStyle: "exact",
    });
    const ctx7 = rec.external_ids?.context7_id ?? null;
    recommendedPins.push({
      id: rec.id,
      name: rec.name,
      layer,
      pinned_version: pin.pinned_version,
      license_spdx: pin.license_spdx,
      status: pin.status,
      manifest_snippet: pin.manifest_snippet,
      context7_id: ctx7,
      docs_url: rec.links.documentation ?? rec.links.official_site ?? null,
      mcp_server_id: rec.agent_access?.mcp_server_id ?? null,
    });
    if (ctx7) {
      docsHandoff.push({
        id: rec.id,
        context7_id: ctx7,
        version: pin.pinned_version,
        docs_url: rec.links.documentation ?? null,
      });
    }
    const traps = rec.ai_coding_fit?.llm_hallucination_traps ?? [];
    for (const trap of traps.slice(0, 3)) {
      hallucinationTraps.push({
        resource_id: rec.id,
        name: rec.name,
        trap,
        ...(rec.runtime_targets ? { runtime_targets: rec.runtime_targets } : {}),
      });
    }
    // Check direct incompatible_with edges against other chosen stack IDs
    for (const edge of recordEdges(rec)) {
      if (edge.relation === "incompatible_with" && seenIds.has(edge.target_id)) {
        hallucinationTraps.push({
          resource_id: rec.id,
          name: rec.name,
          trap: `Incompatible with ${edge.target_id}${edge.conditions ? `: ${edge.conditions}` : ""}`,
        });
      }
    }
  }

  // 4. Pairwise stack & runtime-target conflicts
  const activeStackIds = [...seenIds];
  const stackConflicts = detectStackConflicts(records, activeStackIds, undefined, {
    ecosystem: ecosystem ?? undefined,
    runtimeTarget: runtimeTarget ?? undefined,
    policy: request.policy,
  });

  // 5. Never-use warnings relevant to the task/stack
  const nu = neverUseFor(pool, {
    stackIds: activeStackIds.length > 0 ? activeStackIds : undefined,
    query: request.task,
    limit: 5,
  });
  const neverUse = nu.items.slice(0, 5).map((item) => ({
    id: item.id,
    name: item.name,
    reason_codes: item.reason_codes,
  }));

  // 6. Relevant playbooks (matched via audit or related_resource_ids overlap)
  for (const pb of playbooks) {
    if (pb.related_resource_ids.some((rid) => seenIds.has(rid))) {
      matchedPlaybookSlugs.add(pb.slug);
    }
  }
  const matchedPlaybooks = playbooks
    .filter((pb) => matchedPlaybookSlugs.has(pb.slug))
    .slice(0, 4)
    .map((pb) => ({ slug: pb.slug, title: pb.title, summary: pb.summary }));

  return {
    task: request.task,
    ecosystem,
    runtime_target: runtimeTarget,
    manifest_findings: manifestFindings,
    recommended_pins: recommendedPins,
    stack_conflicts: stackConflicts,
    hallucination_traps: hallucinationTraps.slice(0, 12),
    never_use: neverUse,
    playbooks: matchedPlaybooks,
    docs_handoff: docsHandoff,
    unknowns: [...new Set(unknowns)].slice(0, 6),
  };
}
