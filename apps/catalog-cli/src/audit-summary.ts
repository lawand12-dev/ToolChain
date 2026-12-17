import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type {
  ConsolidationOpportunity,
  McpConfigAuditResult,
  McpConfigEntry,
  ProjectAuditReport,
  StackConflict,
} from "@toolchain-run/catalog-core";

const MCP_CONFIG_CANDIDATES = [
  ".mcp.json",
  ".cursor/mcp.json",
  ".vscode/mcp.json",
  "opencode.json",
] as const;

const INFORMATIONAL_CONFLICT_KINDS = new Set<StackConflict["kind"]>([
  "missing_required_dependency",
  "duplicate_subcategory_capability",
]);

/** Discover standard project-local MCP config files in a directory without walking up. */
export function discoverMcpConfigFiles(targetDir: string): McpConfigEntry[] {
  const found: McpConfigEntry[] = [];
  for (const rel of MCP_CONFIG_CANDIDATES) {
    const full = join(targetDir, rel);
    if (!existsSync(full)) continue;
    try {
      found.push({ path: rel, content: readFileSync(full, "utf8") });
    } catch {
      // Skip unreadable files rather than failing the whole manifest audit.
    }
  }
  return found;
}

/**
 * Format a concise, high-signal terminal audit summary for instant developer feedback.
 * Separates actionable risks (EOL, CVEs, license alerts, hard incompatibilities, MCP config
 * findings) from informational transitive dependency notes.
 */
export function formatAuditHuman(
  report: ProjectAuditReport,
  mcpAudit: Pick<McpConfigAuditResult, "findings"> | null = null,
  consolidations: ConsolidationOpportunity[] = [],
): string {
  const actionableConflicts = report.stack_conflicts.filter(
    (c) => !INFORMATIONAL_CONFLICT_KINDS.has(c.kind),
  );
  const infoConflictCount = report.stack_conflicts.length - actionableConflicts.length;
  const mcpFindings = mcpAudit?.findings ?? [];
  const mcpHigh = mcpFindings.filter((f) => f.severity === "high");
  const mcpOther = mcpFindings.filter((f) => f.severity !== "high");

  const hasBlock =
    report.summary.eol_count > 0 ||
    report.summary.advisory_count > 0 ||
    report.summary.license_alert_count > 0 ||
    actionableConflicts.some((c) => c.severity === "error") ||
    mcpHigh.length > 0;
  const hasWarn =
    report.summary.maintenance_count > 0 ||
    report.summary.lock_drift_count > 0 ||
    actionableConflicts.length > 0 ||
    mcpOther.length > 0;

  const verdict = hasBlock ? "BLOCK" : hasWarn ? "WARN" : "PASS";
  const manifests = report.manifests_parsed
    .map((m) => `${m.kind} (${m.dependency_count})`)
    .join(", ");

  const lines: string[] = [
    `ToolChain Audit: ${verdict}`,
    `  Manifests: ${manifests} | Resolved: ${report.summary.resolved_count}/${report.summary.total_dependencies}`,
    `  Risks:     ${report.summary.eol_count} EOL | ${report.summary.advisory_count} CVEs | ${report.summary.license_alert_count} license | ${actionableConflicts.length} conflicts | ${mcpFindings.length} MCP findings`,
  ];

  if (report.eol_or_outdated.length > 0) {
    lines.push("", "Version risks:");
    for (const dep of report.eol_or_outdated.slice(0, 8)) {
      const status = (dep.version_check.installed_status ?? "outdated").toUpperCase();
      const pin = dep.version_check.latest_stable
        ? ` -> pin ${dep.version_check.latest_stable}`
        : "";
      lines.push(
        `  [${status}] ${dep.package_name}@${dep.installed_spec} (${dep.resource_id})${pin}`,
      );
    }
  }

  if (report.advisory_findings.length > 0) {
    lines.push("", "Security advisories (OSV):");
    for (const adv of report.advisory_findings.slice(0, 8)) {
      const sev = (adv.max_severity ?? "unknown").toUpperCase();
      const ids = adv.advisories
        .slice(0, 3)
        .map((a) => a.id)
        .join(", ");
      lines.push(`  [${sev}] ${adv.package_name} (${adv.resource_id}): ${ids}`);
    }
  }

  if (report.license_alerts.length > 0) {
    lines.push("", "License alerts:");
    for (const lic of report.license_alerts.slice(0, 8)) {
      lines.push(
        `  [${lic.severity.toUpperCase()}] ${lic.resource_name} (${lic.license_spdx}): ${lic.detail}`,
      );
    }
  }

  if (actionableConflicts.length > 0) {
    lines.push("", "Stack conflicts:");
    for (const c of actionableConflicts.slice(0, 8)) {
      lines.push(`  [${c.severity.toUpperCase()}] ${c.kind}: ${c.detail}`);
    }
  }

  if (report.lock_findings.length > 0) {
    lines.push("", "StackLock drift:");
    for (const f of report.lock_findings.slice(0, 8)) {
      lines.push(`  [${f.severity.toUpperCase()}] ${f.code}: ${f.detail}`);
    }
  }

  if (mcpFindings.length > 0) {
    lines.push("", "MCP config findings:");
    for (const f of mcpFindings.slice(0, 8)) {
      const target = f.server ? `${f.path} (${f.server})` : f.path;
      lines.push(`  [${f.severity.toUpperCase()}] ${f.code} in ${target}: ${f.detail}`);
    }
  }

  if (consolidations.length > 0) {
    lines.push("", "Stack consolidation opportunities (already owned capabilities):");
    for (const c of consolidations.slice(0, 6)) {
      lines.push(
        `  [SIMPLIFY] ${c.existing_name} -> ${c.capability_name} can replace ${c.replaces_id} (${c.docs_url})`,
      );
    }
  }

  if (infoConflictCount > 0) {
    lines.push(
      "",
      `Notes: ${infoConflictCount} informational graph hints hidden (run with --format md or --format json for full report).`,
    );
  }

  if (verdict === "PASS") {
    lines.push(
      "",
      "Next: block bad agent installs automatically -> curl -fsSL https://toolchain.run/install.sh | sh",
    );
  }

  return lines.join("\n");
}
