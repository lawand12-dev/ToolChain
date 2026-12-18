/**
 * 1-Command Evidence Challenge (`catalog dispute <id> <field> --source <url>`).
 *
 * Validates proposed updates/corrections against ToolChain's source-trust
 * rules (ST-01 through ST-07) offline before generating a structured evidence
 * snippet and ready-to-submit PR/issue template.
 */
import {
  auditEvidenceTrust,
  type EvidenceTrustIssue,
} from "@toolchain-run/catalog-schema/source-trust";
import type { AuthorityType, CatalogRecord, SourceTier } from "@toolchain-run/catalog-schema/types";

export type DisputeInput = {
  field: string;
  claim: string;
  source_url: string;
  source_tier?: SourceTier;
  authority_type?: AuthorityType;
  proposed_value?: string;
  resolved?: boolean;
  observed_at?: string;
};

export type DisputeResult = {
  valid: boolean;
  record_id: string;
  record_name: string;
  field: string;
  trust_issues: EvidenceTrustIssue[];
  evidence_snippet: {
    id: string;
    claim: string;
    source_url: string;
    source_tier: SourceTier;
    authority_type: AuthorityType;
    observed_at: string;
  };
  suggested_branch: string;
  markdown_pr_body: string;
};

function nextEvidenceId(record: CatalogRecord): string {
  const nums = (record.evidence ?? [])
    .map((e) => /^ev-(\d+)$/.exec(e.id)?.[1])
    .filter((n): n is string => Boolean(n))
    .map(Number);
  const next = nums.length > 0 ? Math.max(...nums) + 1 : 1;
  return `ev-${String(next).padStart(3, "0")}`;
}

/** Validate a proposed evidence challenge against ST-01..ST-07 and build a PR-ready payload. */
export function buildEvidenceDispute(record: CatalogRecord, input: DisputeInput): DisputeResult {
  const today = input.observed_at?.trim() || new Date().toISOString().slice(0, 10);
  const sourceTier: SourceTier = input.source_tier ?? "tier1_official_primary";
  const authorityType: AuthorityType = input.authority_type ?? "observed";
  const evId = nextEvidenceId(record);

  const synthetic: CatalogRecord = {
    ...record,
    evidence: [
      ...(record.evidence ?? []),
      {
        id: evId,
        claim: input.claim.trim(),
        source_url: input.source_url.trim(),
        source_type:
          sourceTier === "tier2_registry_advisory" ? "package_registry" : "official_documentation",
        source_tier: sourceTier,
        authority_type: authorityType,
        scope: {},
        observed_at: today,
        verification: "verified_from_official_source",
        confidence: "high",
      },
    ],
  };

  const allIssues = auditEvidenceTrust(synthetic, { today });
  const newEvIssues = allIssues.filter((i) => i.evidence_id === evId);
  const hardErrors = newEvIssues.filter((i) => i.severity === "error");

  const slug = record.id.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
  const fieldSlug = input.field.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
  const suggestedBranch = `fix/dispute-${slug}-${fieldSlug}`;

  const evidenceSnippet = {
    id: evId,
    claim: input.claim.trim(),
    source_url: input.source_url.trim(),
    source_tier: sourceTier,
    authority_type: authorityType,
    observed_at: today,
  };

  const lines = [
    `## Evidence Dispute: \`${record.id}\` (\`${input.field}\`)`,
    "",
    `- **Resource:** ${record.name} (\`${record.id}\`)`,
    `- **Field:** \`${input.field}\``,
    `- **Action:** ${input.resolved ? "Mark trap/regret resolved (`resolved_at` + proof)" : "Update field with primary evidence"}`,
    ...(input.proposed_value ? [`- **Proposed value:** \`${input.proposed_value}\``] : []),
    `- **Source URL:** ${evidenceSnippet.source_url} (\`${sourceTier}\`, \`${authorityType}\`)`,
    `- **Observed at:** ${today}`,
    `- **Source-trust preflight:** ${hardErrors.length === 0 ? "PASS" : `BLOCKED (${hardErrors.length} error(s))`}`,
    "",
    "### Claim",
    "",
    evidenceSnippet.claim,
    "",
    "### Evidence YAML Snippet",
    "",
    "```yaml",
    `- id: ${evidenceSnippet.id}`,
    `  claim: ${JSON.stringify(evidenceSnippet.claim)}`,
    `  source_url: ${evidenceSnippet.source_url}`,
    `  source_tier: ${evidenceSnippet.source_tier}`,
    `  authority_type: ${evidenceSnippet.authority_type}`,
    `  observed_at: "${evidenceSnippet.observed_at}"`,
    "```",
    "",
    "### Verification Checklist",
    "",
    "- [ ] `npm run validate`",
    "- [ ] `npm run check:trust -- --diff`",
    "- [ ] `npx tsx scripts/check-urls.ts --diff`",
  ];

  return {
    valid: hardErrors.length === 0,
    record_id: record.id,
    record_name: record.name,
    field: input.field,
    trust_issues: newEvIssues,
    evidence_snippet: evidenceSnippet,
    suggested_branch: suggestedBranch,
    markdown_pr_body: `${lines.join("\n")}\n`,
  };
}
