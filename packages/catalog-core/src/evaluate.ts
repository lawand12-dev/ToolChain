/**
 * One-shot tool decision dossier (for agents) and human-readable comparison
 * brief (for founders, CTOs, engineering managers, and product leads).
 *
 * Strictly deterministic from catalog facts — never crowns a universal winner.
 */
import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { inferRecordEcosystems } from "./ecosystems.js";
import { recordEdges } from "./edges.js";

export type CompetitorLink = {
  id: string;
  name: string | null;
  direction: "outgoing" | "incoming";
  conditions: string | null;
  status: string;
};

export type ToolDecisionDossier = {
  id: string;
  name: string;
  kind: string;
  primary_category: string | null;
  subcategory: string | null;
  summary: string;
  latest_stable: string | null;
  recommended_version: string | null;
  software_status: string;
  license_spdx: string | null;
  license_history: NonNullable<CatalogRecord["license"]>["license_history"] | null;
  target_ecosystems: string[];
  runtime_targets: string[];
  manifest_file: string | null;
  pricing: CatalogRecord["pricing"] | null;
  lock_in: CatalogRecord["lock_in"] | null;
  agent_access: CatalogRecord["agent_access"] | null;
  linked_mcp_server: {
    id: string;
    name: string;
    official: boolean | null;
    transports: unknown;
    read_only: unknown;
    health_status: unknown;
    privilege_ring: unknown;
  } | null;
  human_fit: CatalogRecord["human_fit"] | null;
  ai_coding_fit: CatalogRecord["ai_coding_fit"] | null;
  ecosystem_health: CatalogRecord["ecosystem_health"] | null;
  operations: CatalogRecord["operations"] | null;
  competitors: CompetitorLink[];
  incompatible_with: { id: string; name: string | null; conditions: string | null }[];
  use_when: string[];
  avoid_when: string[];
  tradeoffs: string[];
  unknowns: string[];
  links: CatalogRecord["links"];
};

/** Build a compact one-shot decision dossier combining technical, agent, and human fit facts. */
export function evaluateToolDecision(
  records: CatalogRecord[],
  id: string,
): ToolDecisionDossier | null {
  const byId = new Map(records.map((r) => [r.id, r]));
  const rec = byId.get(id);
  if (!rec) return null;

  const seenAlt = new Set<string>();
  const competitors: CompetitorLink[] = [];
  const seenIncompat = new Set<string>();
  const incompatibleWith: { id: string; name: string | null; conditions: string | null }[] = [];

  for (const edge of recordEdges(rec)) {
    if (edge.relation === "alternative_to" && !seenAlt.has(edge.target_id)) {
      seenAlt.add(edge.target_id);
      competitors.push({
        id: edge.target_id,
        name: byId.get(edge.target_id)?.name ?? null,
        direction: "outgoing",
        conditions: edge.conditions ?? null,
        status: edge.status,
      });
    }
    if (edge.relation === "incompatible_with" && !seenIncompat.has(edge.target_id)) {
      seenIncompat.add(edge.target_id);
      incompatibleWith.push({
        id: edge.target_id,
        name: byId.get(edge.target_id)?.name ?? null,
        conditions: edge.conditions ?? null,
      });
    }
  }

  for (const other of records) {
    if (other.id === rec.id) continue;
    for (const edge of recordEdges(other)) {
      if (edge.target_id !== rec.id) continue;
      if (edge.relation === "alternative_to" && !seenAlt.has(other.id)) {
        seenAlt.add(other.id);
        competitors.push({
          id: other.id,
          name: other.name,
          direction: "incoming",
          conditions: edge.conditions ?? null,
          status: edge.status,
        });
      }
      if (edge.relation === "incompatible_with" && !seenIncompat.has(other.id)) {
        seenIncompat.add(other.id);
        incompatibleWith.push({
          id: other.id,
          name: other.name,
          conditions: edge.conditions ?? null,
        });
      }
    }
  }

  const mcpEdge = recordEdges(rec).find((e) => e.relation === "controlled_by_mcp");
  const mcpId = rec.agent_access?.mcp_server_id ?? mcpEdge?.target_id ?? null;
  const mcpRec = mcpId ? (byId.get(mcpId) ?? null) : null;

  const fit = rec.fit ?? rec.profile;
  return {
    id: rec.id,
    name: rec.name,
    kind: rec.kind,
    primary_category: rec.primary_category ?? null,
    subcategory: rec.subcategory ?? null,
    summary: rec.summary,
    latest_stable: rec.versions?.latest_stable ?? null,
    recommended_version: rec.versions?.recommended_version ?? null,
    software_status: rec.software_status?.state ?? rec.lifecycle.status,
    license_spdx: rec.license?.spdx ?? null,
    license_history: rec.license?.license_history ?? null,
    target_ecosystems: inferRecordEcosystems(rec),
    runtime_targets: rec.runtime_targets ?? [],
    manifest_file: rec.manifest_file ?? null,
    pricing: rec.pricing ?? null,
    lock_in: rec.lock_in ?? null,
    agent_access: rec.agent_access ?? null,
    linked_mcp_server: mcpRec
      ? {
          id: mcpRec.id,
          name: mcpRec.name,
          official: rec.agent_access?.mcp_official ?? null,
          transports: mcpRec.spec?.["transports"] ?? null,
          read_only: mcpRec.spec?.["read_only"] ?? null,
          health_status: mcpRec.spec?.["health_status"] ?? null,
          privilege_ring: mcpRec.spec?.["privilege_ring"] ?? null,
        }
      : null,
    human_fit: rec.human_fit ?? null,
    ai_coding_fit: rec.ai_coding_fit ?? null,
    ecosystem_health: rec.ecosystem_health ?? null,
    operations: rec.operations ?? null,
    competitors,
    incompatible_with: incompatibleWith,
    use_when: (fit?.use_when ?? []).map((item) => item.statement),
    avoid_when: (fit?.avoid_when ?? []).map((item) => item.statement),
    tradeoffs: (fit?.tradeoffs ?? []).map((item) => item.statement),
    unknowns: rec.unknowns ?? rec.profile?.unknowns ?? [],
    links: rec.links,
  };
}

function fmtVal(value: unknown): string {
  if (value === null || value === undefined) return "unknown";
  if (typeof value === "boolean") return value ? "yes" : "no";
  if (Array.isArray(value)) return value.length > 0 ? value.join(", ") : "unknown";
  return String(value);
}

/**
 * Render an executive-ready, zero-hype Markdown decision brief for human
 * buyers comparing 2-5 tools (e.g., Linear vs Jira, Notion vs Obsidian).
 */
export function formatHumanComparisonBrief(records: CatalogRecord[], ids: string[]): string {
  const byId = new Map(records.map((r) => [r.id, r]));
  const selected = ids
    .map((id) => byId.get(id))
    .filter((r): r is CatalogRecord => Boolean(r))
    .slice(0, 5);
  if (selected.length === 0) return "No matching catalog records found for comparison.";

  const names = selected.map((r) => r.name);
  const lines: string[] = [
    `# Decision Brief: ${names.join(" vs ")}`,
    "",
    "_Evidence-backed comparison from ToolChain. No universal winner is declared; choose based on team constraints._",
    "",
    "## Side-by-Side Comparison",
    "",
    `| Dimension | ${names.join(" | ")} |`,
    `| :--- | ${names.map(() => ":---").join(" | ")} |`,
  ];

  const rows: [string, (r: CatalogRecord) => string][] = [
    ["Latest Stable", (r) => fmtVal(r.versions?.latest_stable)],
    ["License (SPDX)", (r) => fmtVal(r.license?.spdx)],
    ["Pricing Model", (r) => fmtVal(r.pricing?.model)],
    ["Pricing Traps", (r) => fmtVal(r.pricing?.pricing_traps)],
    ["Team Size Fit", (r) => fmtVal(r.human_fit?.team_sizes)],
    ["Workflow Style", (r) => fmtVal(r.human_fit?.workflow_style)],
    ["Learning Curve", (r) => fmtVal(r.human_fit?.learning_curve)],
    ["Admin Overhead", (r) => fmtVal(r.human_fit?.admin_overhead)],
    ["Official MCP", (r) => fmtVal(r.agent_access?.mcp_official)],
    ["Agent Capabilities", (r) => fmtVal(r.agent_access?.agent_capabilities)],
    ["Self-Hostable", (r) => fmtVal(r.lock_in?.self_hostable)],
    ["Export Formats", (r) => fmtVal(r.lock_in?.export_formats)],
    [
      "Compliance",
      (r) =>
        fmtVal(r.operations?.compliance_certifications ?? r.security?.compliance_certifications),
    ],
    [
      "AI Training Opt-Out",
      (r) => fmtVal(r.operations?.ai_training_opt_out ?? r.security?.ai_training_opt_out),
    ],
  ];

  for (const [label, getter] of rows) {
    lines.push(`| ${label} | ${selected.map((r) => getter(r).replace(/\|/g, "/")).join(" | ")} |`);
  }

  lines.push("", "## When to Choose Each Option", "");
  for (const rec of selected) {
    const others = selected
      .filter((o) => o.id !== rec.id)
      .map((o) => o.name)
      .join(" / ");
    lines.push(`### Choose ${rec.name}${others ? ` over ${others}` : ""} when`);
    const useWhen = (rec.fit?.use_when ?? rec.profile?.use_when ?? []).map((f) => f.statement);
    if (useWhen.length > 0) {
      for (const s of useWhen) lines.push(`- ${s}`);
    } else {
      lines.push("- No verified `use_when` statements recorded yet.");
    }
    const avoidWhen = (rec.fit?.avoid_when ?? rec.profile?.avoid_when ?? []).map(
      (f) => f.statement,
    );
    if (avoidWhen.length > 0) {
      lines.push("", `**Avoid ${rec.name} when:**`);
      for (const s of avoidWhen) lines.push(`- ${s}`);
    }
    if (rec.human_fit?.official_importers?.length || rec.human_fit?.migration_notes) {
      lines.push(
        "",
        `**Migration & Importers (${fmtVal(rec.human_fit.migration_effort)} effort):** ${
          rec.human_fit.official_importers?.length
            ? `Importers: ${rec.human_fit.official_importers.join(", ")}. `
            : ""
        }${rec.human_fit.migration_notes ?? ""}`.trim(),
      );
    }
    lines.push("");
  }

  const allUnknowns = selected.flatMap((r) =>
    (r.unknowns ?? r.profile?.unknowns ?? []).map((u) => `${r.name}: ${u}`),
  );
  if (allUnknowns.length > 0) {
    lines.push("## Explicit Unknowns", "");
    for (const u of allUnknowns) lines.push(`- ${u}`);
  }

  return lines.join("\n");
}
