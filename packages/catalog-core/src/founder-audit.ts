/**
 * Instant Founder / CTO Stack Audit (`catalog audit --founder`).
 *
 * Pure, offline diagnostic turning a list of stack IDs (from repo manifests or
 * SaaS stack input) into a 1-page founder decision brief: 3-stage TCO curve,
 * pricing traps, 1-way doors + escape hatches, "You Already Own This"
 * consolidation opportunities, geo/talent risks, health risks, and policy
 * compliance.
 */
import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { classifyReversibility, type ReversibilityAssessment } from "./adopt.js";
import {
  analyzeStackHealth,
  estimateStackCost,
  type StackCostEstimate,
  type StackHealthReport,
} from "./decision-intel.js";
import { inferDeliveryModel } from "./perfect.js";
import {
  evaluatePolicyCompliance,
  type PolicyComplianceReport,
  type RepoPolicy,
} from "./policy.js";
import { type ConsolidationOpportunity, findConsolidationOpportunities } from "./repo-context.js";

export type OneWayDoorFinding = {
  id: string;
  name: string;
  delivery_model: string;
  lock_in_level: string;
  reversibility: ReversibilityAssessment;
};

export type GeoOrTalentRisk = {
  id: string;
  name: string;
  geo_availability: string | null;
  restricted_regions: string[];
  talent_pool_liquidity: string | null;
  reasons: string[];
};

export type FounderStackAudit = {
  title: string;
  stack_ids: string[];
  missing_ids: string[];
  cost_estimate: StackCostEstimate;
  checkpoint_totals_usd_month: {
    mvp: number;
    startup: number;
    enterprise: number;
    tools_with_checkpoints: number;
  };
  one_way_doors: OneWayDoorFinding[];
  consolidation_opportunities: ConsolidationOpportunity[];
  geo_and_talent_risks: GeoOrTalentRisk[];
  health: StackHealthReport;
  policy_compliance: PolicyComplianceReport | null;
  unknowns_summary: { id: string; count: number; sample: string[] }[];
};

export type FounderAuditOptions = {
  title?: string;
  installedVersions?: Record<string, string>;
  policy?: RepoPolicy;
};

/** Run a deterministic 1-page CTO/founder stack audit from catalog facts. */
export function buildFounderStackAudit(
  records: CatalogRecord[],
  stackIds: string[],
  opts: FounderAuditOptions = {},
): FounderStackAudit {
  const uniqueIds = [...new Set(stackIds)];
  const byId = new Map(records.map((r) => [r.id, r]));
  const selected: CatalogRecord[] = [];
  const missingIds: string[] = [];
  for (const id of uniqueIds) {
    const rec = byId.get(id);
    if (rec) selected.push(rec);
    else missingIds.push(id);
  }
  const presentIds = selected.map((r) => r.id);

  const costEstimate = estimateStackCost(records, presentIds);
  let mvpSum = 0;
  let startupSum = 0;
  let enterpriseSum = 0;
  let withCheckpoints = 0;
  for (const rec of selected) {
    const cp = rec.pricing?.cost_checkpoints;
    if (!cp) continue;
    withCheckpoints += 1;
    if (typeof cp.mvp_usd_month === "number") mvpSum += cp.mvp_usd_month;
    if (typeof cp.startup_usd_month === "number") startupSum += cp.startup_usd_month;
    if (typeof cp.enterprise_usd_month === "number") enterpriseSum += cp.enterprise_usd_month;
  }

  const oneWayDoors: OneWayDoorFinding[] = [];
  const geoAndTalentRisks: GeoOrTalentRisk[] = [];
  const unknownsSummary: FounderStackAudit["unknowns_summary"] = [];

  for (const rec of selected) {
    const rev = classifyReversibility(rec);
    if (rev.door === "one_way") {
      oneWayDoors.push({
        id: rec.id,
        name: rec.name,
        delivery_model: inferDeliveryModel(rec),
        lock_in_level: rec.lock_in?.level ?? "unknown",
        reversibility: rev,
      });
    }

    const reasons: string[] = [];
    const geo = rec.human_fit?.geo_availability ?? null;
    const restricted = rec.human_fit?.restricted_regions ?? [];
    const talent = rec.human_fit?.talent_pool_liquidity ?? null;
    if (geo && geo !== "global" && geo !== "unknown") {
      reasons.push(
        `geo_availability=${geo}${restricted.length > 0 ? ` (restricted: ${restricted.join(", ")})` : ""}`,
      );
    }
    if (talent === "niche" || talent === "scarce") {
      reasons.push(`talent_pool_liquidity=${talent} (hiring/onboarding risk)`);
    }
    if (reasons.length > 0) {
      geoAndTalentRisks.push({
        id: rec.id,
        name: rec.name,
        geo_availability: geo,
        restricted_regions: restricted,
        talent_pool_liquidity: talent,
        reasons,
      });
    }

    const unknowns = rec.unknowns ?? rec.profile?.unknowns ?? [];
    if (unknowns.length > 0) {
      unknownsSummary.push({ id: rec.id, count: unknowns.length, sample: unknowns.slice(0, 2) });
    }
  }

  const consolidation = findConsolidationOpportunities(records, presentIds, presentIds);
  const health = analyzeStackHealth(records, presentIds, {
    installedVersions: opts.installedVersions,
    policy: opts.policy,
  });
  const policyCompliance = opts.policy
    ? evaluatePolicyCompliance(records, presentIds, opts.policy)
    : null;

  return {
    title: opts.title?.trim() || "Founder Stack Diagnostic",
    stack_ids: presentIds,
    missing_ids: missingIds,
    cost_estimate: costEstimate,
    checkpoint_totals_usd_month: {
      mvp: Math.round(mvpSum * 100) / 100,
      startup: Math.round(startupSum * 100) / 100,
      enterprise: Math.round(enterpriseSum * 100) / 100,
      tools_with_checkpoints: withCheckpoints,
    },
    one_way_doors: oneWayDoors,
    consolidation_opportunities: consolidation,
    geo_and_talent_risks: geoAndTalentRisks,
    health,
    policy_compliance: policyCompliance,
    unknowns_summary: unknownsSummary,
  };
}

/** Render a concise 1-page Markdown diagnostic for founders and CTOs. */
export function formatFounderAuditMarkdown(audit: FounderStackAudit): string {
  const lines: string[] = [
    `# ${audit.title}`,
    "",
    `- **Stack size:** ${audit.stack_ids.length} verified tool(s)${audit.missing_ids.length > 0 ? ` (${audit.missing_ids.length} not in catalog: ${audit.missing_ids.join(", ")})` : ""}`,
    `- **Health status:** ${audit.health.healthy ? "HEALTHY" : "ACTION REQUIRED"}`,
    ...(audit.policy_compliance
      ? [
          `- **Org policy:** ${audit.policy_compliance.passed ? "PASS" : `FAIL (${audit.policy_compliance.violations.length} violation(s))`}`,
        ]
      : []),
    "",
    "## 1. Cost Curve & Pricing Cliffs",
    "",
  ];

  for (const stage of audit.cost_estimate.stages) {
    lines.push(`- **${stage.label}:** ~$${stage.known_monthly_min_usd}/mo known minimum`);
  }
  if (audit.checkpoint_totals_usd_month.tools_with_checkpoints > 0) {
    const cp = audit.checkpoint_totals_usd_month;
    lines.push(
      `- **Verified 3-stage checkpoints (${cp.tools_with_checkpoints} tool(s)):** MVP $${cp.mvp}/mo -> Startup $${cp.startup}/mo -> Enterprise $${cp.enterprise}/mo`,
    );
  }
  if (audit.cost_estimate.traps_summary.length > 0) {
    lines.push("", "Pricing traps flagged:");
    for (const trap of audit.cost_estimate.traps_summary) {
      lines.push(
        `- **${trap.name}** (\`${trap.id}\`): ${trap.traps.join(", ") || "warning"}${trap.warning ? ` — ${trap.warning}` : ""}`,
      );
    }
  }

  lines.push("", "## 2. One-Way Doors & Escape Hatches", "");
  if (audit.one_way_doors.length === 0) {
    lines.push("- No high-lock-in / 1-way doors detected in current stack.");
  } else {
    for (const item of audit.one_way_doors) {
      lines.push(
        `- **${item.name}** (\`${item.id}\`, ${item.delivery_model}, lock-in: ${item.lock_in_level}): ${item.reversibility.rationale}`,
      );
      lines.push(`  - Escape hatch: ${item.reversibility.escape_hatch}`);
    }
  }

  lines.push("", "## 3. Consolidation (You Already Own This)", "");
  if (audit.consolidation_opportunities.length === 0) {
    lines.push("- No redundant tools flagged via verified `capabilities[].can_replace`.");
  } else {
    for (const opp of audit.consolidation_opportunities) {
      lines.push(`- ${opp.note}`);
    }
  }

  if (audit.geo_and_talent_risks.length > 0) {
    lines.push("", "## 4. Geo Availability & Hiring Liquidity Risks", "");
    for (const risk of audit.geo_and_talent_risks) {
      lines.push(`- **${risk.name}** (\`${risk.id}\`): ${risk.reasons.join("; ")}`);
    }
  }

  lines.push("", "## 5. Lifecycle, Security & Governance Risks", "");
  if (audit.health.eol_findings.length > 0) {
    for (const eol of audit.health.eol_findings) {
      lines.push(
        `- [EOL] \`${eol.id}\` major ${eol.major} (${eol.installed_version}) is End of Life.`,
      );
    }
  }
  if (audit.health.advisory_findings.length > 0) {
    for (const adv of audit.health.advisory_findings) {
      lines.push(
        `- [SECURITY] \`${adv.id}\` has ${adv.count} advisory(ies) (max CVSS ${adv.max_cvss}).`,
      );
    }
  }
  if (audit.health.relicense_or_transfer_risks.length > 0) {
    for (const risk of audit.health.relicense_or_transfer_risks) {
      lines.push(`- [CONTINUITY] **${risk.name}** (\`${risk.id}\`): ${risk.reasons.join(", ")}.`);
    }
  }
  if (
    audit.health.eol_findings.length === 0 &&
    audit.health.advisory_findings.length === 0 &&
    audit.health.relicense_or_transfer_risks.length === 0
  ) {
    lines.push("- No EOL, high-CVSS, or continuity risks recorded for this stack.");
  }

  if (audit.policy_compliance && audit.policy_compliance.violations.length > 0) {
    lines.push("", "## 6. Org Policy Violations", "");
    for (const v of audit.policy_compliance.violations) {
      lines.push(`- [${v.rule}] ${v.detail}`);
    }
  }

  if (audit.unknowns_summary.length > 0) {
    lines.push("", "## Explicit Unknowns", "");
    for (const u of audit.unknowns_summary.slice(0, 8)) {
      lines.push(`- \`${u.id}\` (${u.count}): ${u.sample.join(" | ")}`);
    }
  }

  return `${lines.join("\n")}\n`;
}
