import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { McpConfigAuditResult, ProjectAuditReport } from "@toolchain-run/catalog-core";
import { describe, expect, it } from "vitest";
import { discoverMcpConfigFiles, formatAuditHuman } from "./audit-summary";

function makeBaseReport(overrides: Partial<ProjectAuditReport> = {}): ProjectAuditReport {
  return {
    schema_version: "1.0.0",
    audited_at: "2026-12-17",
    manifests_parsed: [{ kind: "package.json", dependency_count: 5 }],
    resolved_dependencies: [],
    advisory_findings: [],
    unresolved_packages: [],
    eol_or_outdated: [],
    license_alerts: [],
    lock_findings: [],
    stack_conflicts: [],
    recommended_playbooks: [],
    sbom: {
      cyclonedx: {
        bomFormat: "CycloneDX",
        specVersion: "1.6",
        version: 1,
        metadata: { timestamp: "2026-12-17T00:00:00Z", tools: { components: [] } },
        components: [],
        dependencies: [],
        vulnerabilities: [],
      },
      spdx: {
        spdxVersion: "SPDX-2.3",
        dataLicense: "CC0-1.0",
        SPDXID: "SPDXRef-DOCUMENT",
        name: "test",
        documentNamespace: "https://example.test",
        creationInfo: { created: "2026-12-17T00:00:00Z", creators: [] },
        packages: [],
        relationships: [],
      },
    },
    cyclonedx_bom: { bomFormat: "CycloneDX", specVersion: "1.6", version: 1, components: [] },
    summary: {
      total_dependencies: 5,
      resolved_count: 5,
      unresolved_count: 0,
      eol_count: 0,
      maintenance_count: 0,
      conflict_count: 0,
      license_alert_count: 0,
      advisory_count: 0,
      playbook_count: 0,
      lock_drift_count: 0,
    },
    ...overrides,
  };
}

describe("formatAuditHuman", () => {
  it("reports PASS and hides noisy transitive dependency hints", () => {
    const report = makeBaseReport({
      stack_conflicts: [
        {
          severity: "warning",
          kind: "missing_required_dependency",
          resource_ids: ["tech:vitest", "tech:chai"],
          detail: "tech:vitest requires tech:chai, which is not listed in the stack.",
          evidence_ids: [],
        },
      ],
      summary: {
        total_dependencies: 5,
        resolved_count: 5,
        unresolved_count: 0,
        eol_count: 0,
        maintenance_count: 0,
        conflict_count: 1,
        license_alert_count: 0,
        advisory_count: 0,
        playbook_count: 0,
        lock_drift_count: 0,
      },
    });
    const out = formatAuditHuman(report, null);
    expect(out).toContain("ToolChain Audit: PASS");
    expect(out).toContain("0 conflicts");
    expect(out).toContain("1 informational graph hints hidden");
    expect(out).toContain("https://toolchain.run/install.sh");
  });

  it("reports BLOCK when EOL versions or high-severity MCP findings exist", () => {
    const report = makeBaseReport({
      eol_or_outdated: [
        {
          package_name: "@apollo/server",
          ecosystem: "npm",
          installed_spec: "4.9.5",
          normalized_version: "4.9.5",
          source_manifest: "package.json",
          resource_id: "tech:apollo-server",
          resource_name: "Apollo Server",
          kind: "library",
          license_spdx: "MIT",
          purl: "pkg:npm/%40apollo/server@4.9.5",
          package_purl: "pkg:npm/%40apollo/server@4.9.5",
          osv_ecosystem: "npm",
          advisories: [],
          max_advisory_severity: null,
          version_check: {
            resource_id: "tech:apollo-server",
            name: "Apollo Server",
            scheme: "semver",
            latest_stable: "6.0.0",
            recommended_version: "6.0.0",
            minimum_supported: "5.0.0",
            lts: null,
            installed_version: "4.9.5",
            installed_major: "4",
            installed_status: "eol",
            upgrade_recommended: true,
            docs_url: null,
            migration_url: null,
            tracked_majors: [],
            version_snapshot: null,
            last_verified_at: "2026-12-17",
            advisory: "EOL",
          },
        },
      ],
      summary: {
        total_dependencies: 5,
        resolved_count: 5,
        unresolved_count: 0,
        eol_count: 1,
        maintenance_count: 0,
        conflict_count: 0,
        license_alert_count: 0,
        advisory_count: 0,
        playbook_count: 0,
        lock_drift_count: 0,
      },
    });
    const mcpAudit: Pick<McpConfigAuditResult, "findings"> = {
      findings: [
        {
          severity: "high",
          code: "plaintext-secret",
          path: ".mcp.json",
          server: "custom",
          detail: "env key API_KEY contains a hardcoded token",
        },
      ],
    };
    const out = formatAuditHuman(report, mcpAudit);
    expect(out).toContain("ToolChain Audit: BLOCK");
    expect(out).toContain("[EOL] @apollo/server@4.9.5 (tech:apollo-server) -> pin 6.0.0");
    expect(out).toContain("[HIGH] plaintext-secret in .mcp.json (custom)");
  });
});

describe("discoverMcpConfigFiles", () => {
  it("discovers standard project MCP config files", () => {
    const dir = mkdtempSync(join(tmpdir(), "tc-mcp-disc-"));
    try {
      writeFileSync(join(dir, ".mcp.json"), '{"mcpServers":{}}');
      const entries = discoverMcpConfigFiles(dir);
      expect(entries).toHaveLength(1);
      expect(entries[0]?.path).toBe(".mcp.json");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
