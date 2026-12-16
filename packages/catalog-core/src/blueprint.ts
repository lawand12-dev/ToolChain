import type { CatalogRecord, CollectionManifest } from "@toolchain-run/catalog-schema/types";
import {
  LAYER_DEFS,
  passesConstraints,
  scoreCandidate,
  toCandidate,
  tokenize,
} from "./blueprint-layers.js";
import { matchesEcosystem } from "./ecosystems.js";
import type { StackConflict } from "./impact.js";
import { detectStackConflicts } from "./impact.js";

export type BlueprintRequest = {
  description: string;
  requirements?: string[];
  languages?: string[];
  ecosystem?: string;
  runtime_target?: string;
  deployment?: string;
  constraints?: string[];
  existing_stack?: string[];
  include_skills?: boolean;
  include_mcp?: boolean;
  max_candidates_per_layer?: number;
};

export type BlueprintCandidate = {
  id: string;
  name: string;
  kind: string;
  subcategory: string | null;
  summary: string;
  why_matched: string[];
  latest_stable: string | null;
  recommended_version: string | null;
  minimum_supported: string | null;
  tracked_majors: { major: string; status: string; migration_url: string | null }[];
  lts: string | null;
  license_spdx: string | null;
  pricing_model: string;
  software_status: string;
  verification_status: string;
  last_verified_at: string;
  docs_url: string | null;
  repository_url: string | null;
  install_command: string | null;
  platforms: string[];
  languages: string[];
  env_vars: { name: string; required: boolean; secret: boolean }[];
  tradeoffs: string[];
  avoid_when: string[];
  alternatives: string[];
  security_notes: string | null;
  permissions_required: string[];
  evidence_ids: string[];
  unknowns: string[];
};

export type BlueprintLayer = {
  layer: string;
  label: string;
  purpose: string;
  candidates: BlueprintCandidate[];
  unresolved_decision: string | null;
};

export type BlueprintSetupSuggestion = {
  resource_id: string;
  name: string;
  command: string;
  requires_user_review: true;
};

export type ProjectBlueprint = {
  schema_version: "1.0.0";
  generated_at: string;
  project_summary: string;
  detected_signals: string[];
  requirements: string[];
  constraints_applied: string[];
  existing_stack_resolved: string[];
  assumptions: string[];
  layers: BlueprintLayer[];
  matched_collections: {
    slug: string;
    title: string;
    summary: string;
    member_count: number;
  }[];
  agent_skills: BlueprintCandidate[];
  mcp_servers: BlueprintCandidate[];
  suggested_setup_commands: BlueprintSetupSuggestion[];
  security_and_permissions: {
    resource_id: string;
    name: string;
    execution_model: string;
    permissions_required: string[];
    trust_notes: string | null;
  }[];
  stack_conflicts: StackConflict[];
  unresolved_decisions: string[];
  evidence_references: { resource_id: string; evidence_id: string; source_url: string }[];
  note: string;
};

/**
 * Deterministic, zero-LLM engineering project preparation blueprint generator.
 * Evaluates canonical catalog records and curated collections against project
 * requirements, surfacing candidates, version constraints, trade-offs, security
 * notes, compatible Agent Skills, MCP servers, and explicit unresolved decisions.
 */
export function prepareProjectBlueprint(
  records: CatalogRecord[],
  collections: CollectionManifest[],
  request: BlueprintRequest,
): ProjectBlueprint {
  const maxPerLayer = Math.min(Math.max(request.max_candidates_per_layer ?? 3, 1), 5);
  const fullText = [
    request.description,
    ...(request.requirements ?? []),
    ...(request.languages ?? []),
    request.deployment ?? "",
    ...(request.constraints ?? []),
  ].join(" ");
  const tokens = tokenize(fullText);

  const langs = new Set<string>((request.languages ?? []).map((l) => l.toLowerCase()));
  for (const common of ["typescript", "javascript", "python", "rust", "go", "sql"]) {
    if (tokens.has(common)) langs.add(common);
  }
  if (tokens.has("nextjs") || tokens.has("next") || tokens.has("react") || tokens.has("drizzle")) {
    langs.add("typescript");
  }

  const constraints = new Set<string>(
    (request.constraints ?? []).map((c) => c.toLowerCase().trim()),
  );
  if (tokens.has("open-source") || fullText.toLowerCase().includes("open source")) {
    constraints.add("open-source-only");
  }
  if (
    fullText.toLowerCase().includes("self-hosted") ||
    fullText.toLowerCase().includes("self hosted")
  ) {
    constraints.add("self-hosted");
  }

  const existingIds = new Set<string>();
  for (const item of request.existing_stack ?? []) {
    const q = item.toLowerCase().trim();
    const match = records.find(
      (r) =>
        r.id.toLowerCase() === q ||
        r.name.toLowerCase() === q ||
        (r.aliases ?? []).some((a) => a.toLowerCase() === q),
    );
    if (match) existingIds.add(match.id);
  }

  const eligible = records.filter((r) => {
    if (!passesConstraints(r, constraints)) return false;
    if (request.ecosystem && !matchesEcosystem(r, request.ecosystem)) return false;
    if (
      request.runtime_target &&
      r.runtime_targets &&
      r.runtime_targets.length > 0 &&
      !r.runtime_targets.some((rt) => rt.toLowerCase() === request.runtime_target?.toLowerCase())
    ) {
      return false;
    }
    return true;
  });
  const detectedSignals: string[] = [];

  const isFullstackRequest =
    tokens.has("saas") ||
    tokens.has("fullstack") ||
    fullText.toLowerCase().includes("full-stack") ||
    (tokens.has("web") && (tokens.has("app") || tokens.has("application")));

  const layers: BlueprintLayer[] = [];
  const allSelectedRecords = new Map<string, CatalogRecord>();

  for (const def of LAYER_DEFS) {
    const matchedKeywords = def.triggerKeywords.filter((k) => tokens.has(k));
    const hasExistingInLayer = [...existingIds].some((id) => {
      const r = records.find((x) => x.id === id);
      return r?.subcategory && def.subcategories.includes(r.subcategory);
    });
    if (
      matchedKeywords.length === 0 &&
      !(isFullstackRequest && def.alwaysForFullstack) &&
      !hasExistingInLayer
    ) {
      continue;
    }
    if (matchedKeywords.length > 0) {
      detectedSignals.push(`${def.layer}: ${matchedKeywords.slice(0, 4).join(", ")}`);
    }

    let pool = eligible.filter((r) => r.subcategory && def.subcategories.includes(r.subcategory));
    if (def.requiredTags?.length) {
      pool = pool.filter((r) => def.requiredTags!.every((t) => (r.tags ?? []).includes(t)));
    }
    if (pool.length === 0) continue;

    const scored = pool
      .map((rec) => ({
        rec,
        ...scoreCandidate(rec, tokens, langs, request.deployment ?? null, existingIds, constraints),
      }))
      .sort((a, b) => b.score - a.score || a.rec.name.localeCompare(b.rec.name))
      .slice(0, maxPerLayer);

    for (const s of scored) allSelectedRecords.set(s.rec.id, s.rec);

    const unresolved =
      scored.length > 1
        ? `Choose between ${scored.map((s) => s.rec.name).join(" vs ")} based on team familiarity, operational model, and license fit.`
        : null;

    layers.push({
      layer: def.layer,
      label: def.label,
      purpose: def.purpose,
      candidates: scored.map((s) => toCandidate(s.rec, s.reasons)),
      unresolved_decision: unresolved,
    });
  }

  if (layers.length === 0) {
    const topMatches = eligible
      .filter((r) => r.kind !== "agent_skill" && r.kind !== "mcp_server")
      .map((rec) => ({
        rec,
        ...scoreCandidate(rec, tokens, langs, request.deployment ?? null, existingIds, constraints),
      }))
      .sort((a, b) => b.score - a.score || a.rec.name.localeCompare(b.rec.name))
      .slice(0, maxPerLayer);
    for (const s of topMatches) allSelectedRecords.set(s.rec.id, s.rec);
    layers.push({
      layer: "general_candidates",
      label: "Matched Engineering Candidates",
      purpose: "Best-matching verified resources from the catalog for the provided description.",
      candidates: topMatches.map((s) => toCandidate(s.rec, s.reasons)),
      unresolved_decision:
        "Provide more specific language, data-model, or deployment constraints to narrow architectural layers.",
    });
  }

  const pickByKind = (kind: string, limit: number): BlueprintCandidate[] =>
    eligible
      .filter((r) => r.kind === kind)
      .map((rec) => ({
        rec,
        ...scoreCandidate(rec, tokens, langs, request.deployment ?? null, existingIds, constraints),
      }))
      .sort((a, b) => b.score - a.score || a.rec.name.localeCompare(b.rec.name))
      .slice(0, limit)
      .map((s) => {
        allSelectedRecords.set(s.rec.id, s.rec);
        return toCandidate(s.rec, s.reasons);
      });

  const agentSkills = request.include_skills !== false ? pickByKind("agent_skill", 3) : [];
  const mcpServers = request.include_mcp !== false ? pickByKind("mcp_server", 4) : [];

  const selectedIds = new Set(allSelectedRecords.keys());
  const matchedCollections = collections
    .map((col) => {
      const overlapCount = col.members.filter((m) => selectedIds.has(m.id)).length;
      const colTokens = tokenize(`${col.title} ${col.summary}`);
      let textOverlap = 0;
      for (const t of tokens) {
        if (t.length >= 4 && colTokens.has(t)) textOverlap++;
      }
      return { col, rank: overlapCount * 3 + textOverlap };
    })
    .filter((x) => x.rank > 0)
    .sort((a, b) => b.rank - a.rank || a.col.slug.localeCompare(b.col.slug))
    .slice(0, 3)
    .map((x) => ({
      slug: x.col.slug,
      title: x.col.title,
      summary: x.col.summary,
      member_count: x.col.members.length,
    }));

  const suggestedSetup: BlueprintSetupSuggestion[] = [];
  for (const layer of layers) {
    const primary = layer.candidates[0];
    if (primary?.install_command) {
      suggestedSetup.push({
        resource_id: primary.id,
        name: primary.name,
        command: primary.install_command,
        requires_user_review: true,
      });
    }
  }

  const securityLedger = [...allSelectedRecords.values()]
    .filter((r) => r.security?.trust_notes || (r.security?.permissions_required?.length ?? 0) > 0)
    .map((r) => ({
      resource_id: r.id,
      name: r.name,
      execution_model: r.security?.execution_model ?? "unknown",
      permissions_required: r.security?.permissions_required ?? [],
      trust_notes: r.security?.trust_notes ?? null,
    }));

  const evidenceRefs: { resource_id: string; evidence_id: string; source_url: string }[] = [];
  for (const rec of allSelectedRecords.values()) {
    for (const ev of (rec.evidence ?? []).slice(0, 2)) {
      evidenceRefs.push({
        resource_id: rec.id,
        evidence_id: ev.id,
        source_url: ev.source_url,
      });
    }
  }

  const assumptions: string[] = [];
  if (langs.size === 0) {
    assumptions.push(
      "No primary programming language was specified; candidates span multiple languages.",
    );
  }
  if (!request.deployment) {
    assumptions.push(
      "No deployment environment was specified; both self-hosted and cloud-compatible options are included.",
    );
  }
  if (constraints.size === 0) {
    assumptions.push(
      "No hard license or hosting exclusions were specified; check each candidate's SPDX license and pricing model.",
    );
  }

  const unresolvedDecisions = layers
    .map((l) => l.unresolved_decision)
    .filter((d): d is string => Boolean(d));
  if (mcpServers.some((m) => m.permissions_required.length > 0)) {
    unresolvedDecisions.push(
      "Review MCP server token scopes, filesystem/network blast radius, and read-only flags before enabling in coding agents.",
    );
  }

  const primaryStackIds = [
    ...new Set([
      ...existingIds,
      ...layers.map((l) => l.candidates[0]?.id).filter((id): id is string => Boolean(id)),
    ]),
  ];
  const stackConflicts = detectStackConflicts(records, primaryStackIds);

  return {
    schema_version: "1.0.0",
    generated_at: new Date().toISOString(),
    project_summary: request.description.trim(),
    detected_signals: detectedSignals,
    requirements: request.requirements ?? [],
    constraints_applied: [...constraints],
    existing_stack_resolved: [...existingIds],
    assumptions,
    layers,
    matched_collections: matchedCollections,
    agent_skills: agentSkills,
    mcp_servers: mcpServers,
    suggested_setup_commands: suggestedSetup,
    security_and_permissions: securityLedger,
    stack_conflicts: stackConflicts,
    unresolved_decisions: unresolvedDecisions,
    evidence_references: evidenceRefs,
    note: "Deterministic blueprint compiled from verified ToolChain records. No universal winner is declared; review trade-offs, versions, and security boundaries before installing.",
  };
}

/** Render a portable, vendor-independent Markdown engineering blueprint. */
export function formatBlueprintMarkdown(bp: ProjectBlueprint): string {
  const lines: string[] = [
    "# Engineering Preparation Blueprint",
    "",
    `> Generated by ToolChain (toolchain.run) on ${bp.generated_at.slice(0, 10)}. ${bp.note}`,
    "",
    "## Project summary",
    bp.project_summary,
    "",
  ];

  if (bp.requirements.length > 0) {
    lines.push("## Requirements", ...bp.requirements.map((r) => `- ${r}`), "");
  }
  if (bp.constraints_applied.length > 0) {
    lines.push("## Applied constraints", ...bp.constraints_applied.map((c) => `- \`${c}\``), "");
  }
  if (bp.assumptions.length > 0) {
    lines.push("## Assumptions", ...bp.assumptions.map((a) => `- ${a}`), "");
  }

  lines.push("## Architecture layers and candidate technologies", "");
  for (const layer of bp.layers) {
    lines.push(`### ${layer.label}`, layer.purpose, "");
    for (const c of layer.candidates) {
      const ver = c.latest_stable ?? "unknown";
      const rec = c.recommended_version ? ` (recommended: ${c.recommended_version})` : "";
      lines.push(
        `- **${c.name}** (\`${c.id}\`) | Latest: \`${ver}\`${rec} | License: \`${c.license_spdx ?? "unknown"}\` | Pricing: \`${c.pricing_model}\``,
      );
      lines.push(`  - Why matched: ${c.why_matched.join("; ")}`);
      if (c.docs_url) lines.push(`  - Official docs: ${c.docs_url}`);
      if (c.tradeoffs[0]) lines.push(`  - Trade-off: ${c.tradeoffs[0]}`);
      if (c.alternatives.length > 0) lines.push(`  - Alternatives: ${c.alternatives.join(", ")}`);
    }
    if (layer.unresolved_decision) {
      lines.push("", `**Open decision:** ${layer.unresolved_decision}`);
    }
    lines.push("");
  }

  if (bp.mcp_servers.length > 0) {
    lines.push("## Recommended MCP servers for coding agents", "");
    for (const m of bp.mcp_servers) {
      lines.push(`- **${m.name}** (\`${m.id}\`): ${m.summary}`);
      if (m.security_notes) lines.push(`  - Security: ${m.security_notes}`);
    }
    lines.push("");
  }

  if (bp.agent_skills.length > 0) {
    lines.push("## Relevant Agent Skills", "");
    for (const s of bp.agent_skills) {
      lines.push(`- **${s.name}** (\`${s.id}\`): ${s.summary}`);
    }
    lines.push("");
  }

  if (bp.suggested_setup_commands.length > 0) {
    lines.push("## Suggested setup commands (review before executing)", "");
    for (const cmd of bp.suggested_setup_commands) {
      lines.push(`- **${cmd.name}** (\`${cmd.resource_id}\`): \`${cmd.command}\``);
    }
    lines.push("");
  }

  if (bp.stack_conflicts.length > 0) {
    lines.push("## Stack conflicts and compatibility checks", "");
    for (const c of bp.stack_conflicts) {
      lines.push(`- **[${c.severity.toUpperCase()}] ${c.kind}:** ${c.detail}`);
    }
    lines.push("");
  }

  if (bp.unresolved_decisions.length > 0) {
    lines.push("## Unresolved decisions", ...bp.unresolved_decisions.map((d) => `- ${d}`), "");
  }

  if (bp.evidence_references.length > 0) {
    lines.push("## Primary-source evidence references", "");
    for (const e of bp.evidence_references.slice(0, 20)) {
      lines.push(`- \`${e.resource_id}\` (${e.evidence_id}): ${e.source_url}`);
    }
    lines.push("");
  }

  return lines.join("\n");
}
