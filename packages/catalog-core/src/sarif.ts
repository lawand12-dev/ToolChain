/**
 * Deterministic SARIF 2.1.0 serializer for ToolChain manifest audits,
 * MCP config audits, and skill security audits (GitHub Code Scanning ready).
 */
import type { ProjectAuditReport } from "./audit.js";
import type { McpConfigAuditResult } from "./mcp-config.js";
import type { AuditSkillsResult } from "./vet-skill.js";

export type SarifResult = {
  ruleId: string;
  level: "error" | "warning" | "note";
  message: { text: string };
  locations: {
    physicalLocation: {
      artifactLocation: { uri: string };
      region?: { startLine: number };
    };
  }[];
};

export type SarifLog = {
  $schema: "https://json.schemastore.org/sarif-2.1.0.json";
  version: "2.1.0";
  runs: [
    {
      tool: {
        driver: {
          name: "ToolChain";
          informationUri: "https://toolchain.run";
          version: string;
          rules: { id: string; shortDescription: { text: string } }[];
        };
      };
      results: SarifResult[];
    },
  ];
};

function addRule(rules: Map<string, string>, id: string, description: string): void {
  if (!rules.has(id)) rules.set(id, description);
}

/** Convert audit, MCP config, and skill scan findings into one valid SARIF 2.1.0 log. */
export function buildSarifLog(opts: {
  toolVersion?: string;
  audit?: ProjectAuditReport;
  mcpAudit?: McpConfigAuditResult;
  skillAudit?: AuditSkillsResult;
}): SarifLog {
  const rules = new Map<string, string>();
  const results: SarifResult[] = [];

  if (opts.audit) {
    for (const item of opts.audit.eol_or_outdated) {
      const ruleId = "toolchain/eol-or-outdated";
      addRule(rules, ruleId, "End-of-life or outdated dependency version");
      const vStatus = item.version_check.installed_status ?? "unknown";
      results.push({
        ruleId,
        level: vStatus === "eol" ? "error" : "warning",
        message: {
          text: `${item.package_name} (${item.normalized_version ?? item.installed_spec}): ${vStatus} (latest ${item.version_check.latest_stable ?? "unknown"})`,
        },
        locations: [
          {
            physicalLocation: {
              artifactLocation: { uri: item.source_manifest },
            },
          },
        ],
      });
    }
    for (const adv of opts.audit.advisory_findings) {
      for (const entry of adv.advisories) {
        const ruleId = `toolchain/advisory/${entry.id}`;
        addRule(rules, ruleId, `Known security advisory ${entry.id}`);
        const sev = (entry.severity ?? adv.max_severity ?? "medium").toLowerCase();
        results.push({
          ruleId,
          level: sev === "critical" || sev === "high" ? "error" : "warning",
          message: {
            text: `${adv.package_name} (${adv.resource_name}): ${entry.id} (${sev})`,
          },
          locations: [
            {
              physicalLocation: {
                artifactLocation: { uri: "package.json" },
              },
            },
          ],
        });
      }
    }
    for (const lic of opts.audit.license_alerts) {
      const ruleId = "toolchain/license-policy";
      addRule(rules, ruleId, "License policy or copyleft alert");
      results.push({
        ruleId,
        level: lic.severity === "warning" ? "warning" : "note",
        message: { text: `${lic.resource_name} (${lic.license_spdx}): ${lic.detail}` },
        locations: [
          {
            physicalLocation: {
              artifactLocation: { uri: "package.json" },
            },
          },
        ],
      });
    }
  }

  if (opts.mcpAudit) {
    for (const f of opts.mcpAudit.findings) {
      const ruleId = `toolchain/mcp/${f.code}`;
      addRule(rules, ruleId, `MCP configuration security finding: ${f.code}`);
      results.push({
        ruleId,
        level: f.severity === "high" ? "error" : f.severity === "medium" ? "warning" : "note",
        message: { text: f.detail },
        locations: [{ physicalLocation: { artifactLocation: { uri: f.path } } }],
      });
    }
  }

  if (opts.skillAudit) {
    for (const f of opts.skillAudit.findings) {
      const ruleId = `toolchain/skill/${f.code}`;
      addRule(rules, ruleId, `Agent skill security finding: ${f.code}`);
      results.push({
        ruleId,
        level: f.severity === "critical" || f.severity === "high" ? "error" : "warning",
        message: { text: f.detail },
        locations: [
          {
            physicalLocation: {
              artifactLocation: { uri: f.path },
              region: { startLine: f.line },
            },
          },
        ],
      });
    }
  }

  return {
    $schema: "https://json.schemastore.org/sarif-2.1.0.json",
    version: "2.1.0",
    runs: [
      {
        tool: {
          driver: {
            name: "ToolChain",
            informationUri: "https://toolchain.run",
            version: opts.toolVersion ?? "2.1.0",
            rules: [...rules.entries()].map(([id, text]) => ({
              id,
              shortDescription: { text },
            })),
          },
        },
        results,
      },
    ],
  };
}
