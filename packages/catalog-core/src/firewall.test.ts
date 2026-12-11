import { describe, expect, it } from "vitest";
import { buildPreflightReceipt, evaluateDependencyProposals, maintenanceRiskFor } from "./firewall";
import { makeTestRecord } from "./make-test-record";
import type { CatalogRecord } from "./types";

function cleanRecord(overrides: Partial<CatalogRecord> = {}): CatalogRecord {
  return makeTestRecord({
    id: "lib:clean-tool",
    name: "Clean Tool",
    kind: "library",
    license: { spdx: "MIT", status: "verified", evidence_ids: [] },
    verification: {
      status: "verified",
      last_verified_at: "2099-01-01",
      review_interval_days: 90,
    },
    versions: {
      scheme: "semver",
      latest_stable: "2.1.0",
      recommended_version: "2.1.0",
      tracked_majors: [{ major: "2", status: "current" }],
    },
    ...overrides,
  });
}

describe("evaluateDependencyProposals", () => {
  it("passes a clean in-catalog proposal with a pinned version", () => {
    const record = cleanRecord();
    const [check] = evaluateDependencyProposals(
      [record],
      [{ name: "Clean Tool", version: "2.1.0" }],
      { licensePolicy: "permissive-only" },
    );
    expect(check?.verdict).toBe("pass");
    expect(check?.reason_codes).toEqual([]);
    expect(check?.record_id).toBe("lib:clean-tool");
    expect(check?.resolved_name).toBe("Clean Tool");
    expect(check?.pinned_version).toBe("2.1.0");
    expect(check?.license_spdx).toBe("MIT");
    expect(check?.maintenance_risk).toBe("low");
    expect(check?.vetting).toBeNull();
    expect(check?.advisories).toBeNull();
    expect(check?.max_cvss).toBeNull();
    expect(check?.note).toContain("pinned version 2.1.0");
    expect(check?.note).toContain("still review before installing");
    expect(check?.note.toLowerCase()).not.toContain("safe");
  });

  it("resolves by exact id, alias, github repo, context7 id, and npm package", () => {
    const record = cleanRecord({
      aliases: ["CleanTool alias"],
      external_ids: {
        github_repo: "acme/clean-tool",
        context7_id: "/acme/clean-tool",
        npm_package: "clean-tool-pkg",
        pypi_package: "clean-tool-py",
      },
    });
    const checks = evaluateDependencyProposals(
      [record],
      [
        { name: "unrelated-name", id: "lib:clean-tool" },
        { name: "cleantool alias" },
        { name: "ACME/Clean-Tool" },
        { name: "acme/clean-tool" },
        { name: "clean-tool-pkg" },
        { name: "clean-tool-py" },
        { name: "clean-tool" },
      ],
      { licensePolicy: "any" },
    );
    for (const check of checks) {
      expect(check.record_id).toBe("lib:clean-tool");
      expect(check.verdict).toBe("pass");
    }
  });

  it("marks a missing proposal unknown, never pass", () => {
    const [check] = evaluateDependencyProposals([cleanRecord()], [{ name: "nonexistent-xyz" }], {
      licensePolicy: "any",
    });
    expect(check?.verdict).toBe("unknown");
    expect(check?.reason_codes).toEqual(["not-in-catalog"]);
    expect(check?.record_id).toBeNull();
    expect(check?.resolved_name).toBeNull();
    expect(check?.pinned_version).toBeNull();
    expect(check?.note).toContain("not in catalog");
  });

  it("marks an ambiguous name unknown", () => {
    const a = cleanRecord({ id: "lib:dup-a", name: "Dup Tool" });
    const b = cleanRecord({ id: "lib:dup-b", name: "dup tool" });
    const [check] = evaluateDependencyProposals([a, b], [{ name: "DUP TOOL" }], {
      licensePolicy: "any",
    });
    expect(check?.verdict).toBe("unknown");
    expect(check?.reason_codes).toEqual(["ambiguous-name"]);
    expect(check?.record_id).toBeNull();
  });

  it("blocks an end-of-life major", () => {
    const record = cleanRecord({
      versions: {
        scheme: "semver",
        latest_stable: "2.1.0",
        tracked_majors: [
          { major: "1", status: "eol" },
          { major: "2", status: "current" },
        ],
      },
    });
    const [check] = evaluateDependencyProposals(
      [record],
      [{ name: "Clean Tool", version: "1.5.0" }],
    );
    expect(check?.verdict).toBe("block");
    expect(check?.reason_codes).toContain("eol-version");
    expect(check?.eol_majors).toEqual(["1"]);
  });

  it("blocks known-vulnerable advisories at the CVSS threshold", () => {
    const record = cleanRecord({
      security: {
        advisories: [
          { id: "CVE-LOW", severity: "medium", cvss_score: 5.0 },
          { id: "CVE-HIGH", severity: "critical", cvss_score: 9.8 },
        ],
      },
    });
    const [check] = evaluateDependencyProposals([record], [{ name: "Clean Tool" }]);
    expect(check?.verdict).toBe("block");
    expect(check?.reason_codes).toContain("known-vulnerable");
    expect(check?.max_cvss).toBe(9.8);
    expect(check?.advisories?.[0]?.id).toBe("CVE-HIGH");

    const [relaxed] = evaluateDependencyProposals([record], [{ name: "Clean Tool" }], {
      maxCvssBlock: 10,
      licensePolicy: "any",
    });
    expect(relaxed?.verdict).toBe("pass");
  });

  it("blocks deprecated records", () => {
    const record = cleanRecord({
      lifecycle: { status: "deprecated", checked_at: "2026-11-30" },
    });
    const [check] = evaluateDependencyProposals([record], [{ name: "Clean Tool" }], {
      licensePolicy: "any",
    });
    expect(check?.verdict).toBe("block");
    expect(check?.reason_codes).toContain("deprecated-record");
    expect(check?.lifecycle_status).toBe("deprecated");
    expect(check?.maintenance_risk).toBe("high");
  });

  it("enforces permissive-only license policy", () => {
    const gpl = cleanRecord({
      id: "lib:gpl-tool",
      name: "GPL Tool",
      license: { spdx: "GPL-3.0-only", status: "verified", evidence_ids: [] },
    });
    const mpl = cleanRecord({
      id: "lib:mpl-tool",
      name: "MPL Tool",
      license: { spdx: "MPL-2.0", status: "verified", evidence_ids: [] },
    });
    const checks = evaluateDependencyProposals(
      [gpl, mpl],
      [{ name: "GPL Tool" }, { name: "MPL Tool" }],
      { licensePolicy: "permissive-only" },
    );
    expect(checks[0]?.verdict).toBe("block");
    expect(checks[0]?.reason_codes).toContain("license-policy");
    expect(checks[1]?.verdict).toBe("block");
    expect(checks[1]?.reason_codes).toContain("license-policy");
  });

  it("flags unknown license under permissive-only, passes under any", () => {
    const record = cleanRecord({
      license: { spdx: null, status: "unknown", evidence_ids: [] },
    });
    const [strict] = evaluateDependencyProposals([record], [{ name: "Clean Tool" }], {
      licensePolicy: "permissive-only",
    });
    expect(strict?.verdict).toBe("unknown");
    expect(strict?.reason_codes).toContain("license-unknown");

    const [any] = evaluateDependencyProposals([record], [{ name: "Clean Tool" }], {
      licensePolicy: "any",
    });
    expect(any?.verdict).toBe("pass");
  });

  it("blocks AGPL under no-copyleft but passes under any", () => {
    const record = cleanRecord({
      license: { spdx: "AGPL-3.0-only", status: "verified", evidence_ids: [] },
    });
    const [blocked] = evaluateDependencyProposals([record], [{ name: "Clean Tool" }], {
      licensePolicy: "no-copyleft",
    });
    expect(blocked?.verdict).toBe("block");
    expect(blocked?.reason_codes).toContain("license-policy");

    const [allowed] = evaluateDependencyProposals([record], [{ name: "Clean Tool" }], {
      licensePolicy: "any",
    });
    expect(allowed?.verdict).toBe("pass");
    expect(allowed?.reason_codes).toEqual([]);
  });

  it("flags an untracked major as unknown", () => {
    const [check] = evaluateDependencyProposals(
      [cleanRecord()],
      [{ name: "Clean Tool", version: "5.0.0" }],
      { licensePolicy: "any" },
    );
    expect(check?.verdict).toBe("unknown");
    expect(check?.reason_codes).toContain("version-untracked-major");
  });

  it("flags an unverified version when no majors are tracked", () => {
    const record = cleanRecord({
      versions: { scheme: "semver", latest_stable: "2.0.0" },
    });
    const [check] = evaluateDependencyProposals(
      [record],
      [{ name: "Clean Tool", version: "3.1.0" }],
      { licensePolicy: "any" },
    );
    expect(check?.verdict).toBe("unknown");
    expect(check?.reason_codes).toContain("version-unverified");

    const [sameMajor] = evaluateDependencyProposals(
      [record],
      [{ name: "Clean Tool", version: "2.5.0" }],
      { licensePolicy: "any" },
    );
    expect(sameMajor?.verdict).toBe("pass");
  });

  it("flags a kind mismatch as unknown, not block", () => {
    const [check] = evaluateDependencyProposals(
      [cleanRecord()],
      [{ name: "Clean Tool", kind: "framework" }],
      { licensePolicy: "any" },
    );
    expect(check?.verdict).toBe("unknown");
    expect(check?.reason_codes).toContain("kind-mismatch");
  });

  it("includes vetting facts for mcp_server records only", () => {
    const server = cleanRecord({
      id: "mcp:demo-server",
      name: "Demo Server",
      kind: "mcp_server",
      security: {
        execution_model: "local_code",
        permissions_required: ["filesystem:read"],
      },
      spec: {
        read_only: true,
        transports: ["stdio"],
        auth_methods: ["none"],
        blast_radius: "workspace",
      },
    });
    const [check] = evaluateDependencyProposals([server], [{ name: "Demo Server" }], {
      licensePolicy: "any",
    });
    expect(check?.vetting).toMatchObject({
      execution_model: "local_code",
      permissions_required: ["filesystem:read"],
      read_only: true,
      transports: ["stdio"],
      auth_methods: ["none"],
      blast_radius: "workspace",
      verification_status: "verified",
      last_verified_at: "2099-01-01",
    });

    const [plain] = evaluateDependencyProposals([cleanRecord()], [{ name: "Clean Tool" }], {
      licensePolicy: "any",
    });
    expect(plain?.vetting).toBeNull();
  });
});

describe("maintenanceRiskFor", () => {
  it("returns medium for stale verification", () => {
    const record = cleanRecord({
      verification: {
        status: "verified",
        last_verified_at: "2026-01-01",
        review_interval_days: 90,
      },
    });
    expect(maintenanceRiskFor(record, "2026-06-01")).toBe("medium");
  });

  it("returns medium for non-verified status", () => {
    const record = cleanRecord({
      verification: {
        status: "unverified",
        last_verified_at: "2099-01-01",
        review_interval_days: 90,
      },
    });
    expect(maintenanceRiskFor(record, "2026-06-01")).toBe("medium");
  });

  it("returns low for fresh verified records and unknown without verification", () => {
    const fresh = cleanRecord({
      verification: {
        status: "verified",
        last_verified_at: "2026-05-01",
        review_interval_days: 90,
      },
    });
    expect(maintenanceRiskFor(fresh, "2026-06-01")).toBe("low");

    const bare = makeTestRecord({ id: "lib:bare", name: "Bare Tool" });
    expect(maintenanceRiskFor(bare, "2026-06-01")).toBe("unknown");
  });

  it("returns high for archived software status", () => {
    const record = cleanRecord({ software_status: { state: "archived" } });
    expect(maintenanceRiskFor(record, "2026-06-01")).toBe("high");
  });
});

describe("buildPreflightReceipt", () => {
  it("counts verdicts and separates blocking from warnings", () => {
    const clean = cleanRecord();
    const vulnerable = cleanRecord({
      id: "lib:vuln-tool",
      name: "Vuln Tool",
      security: {
        advisories: [{ id: "CVE-1", severity: "critical", cvss_score: 9.9 }],
      },
    });
    const checks = evaluateDependencyProposals(
      [clean, vulnerable],
      [{ name: "Clean Tool" }, { name: "Vuln Tool" }, { name: "nonexistent-xyz" }],
      { licensePolicy: "any" },
    );
    const receipt = buildPreflightReceipt(checks, {
      catalogVersion: "2026.12",
      generatedAt: "2026-12-11T00:00:00.000Z",
    });
    expect(receipt.ok).toBe(false);
    expect(receipt.counts).toEqual({ pass: 1, block: 1, unknown: 1 });
    expect(receipt.catalog_version).toBe("2026.12");
    expect(receipt.generated_at).toBe("2026-12-11T00:00:00.000Z");
    expect(receipt.blocking).toEqual([
      { name: "Vuln Tool", record_id: "lib:vuln-tool", reason_codes: ["known-vulnerable"] },
    ]);
    expect(receipt.warnings).toEqual([
      { name: "nonexistent-xyz", record_id: null, reason_codes: ["not-in-catalog"] },
    ]);
    expect(receipt.note).toContain("not safe");
    expect(receipt.note).toContain("not a security audit");
  });

  it("resolves a full canonical id passed as the proposal name", () => {
    const checks = evaluateDependencyProposals([cleanRecord()], [{ name: "lib:clean-tool" }], {
      licensePolicy: "any",
    });
    expect(checks[0]?.verdict).toBe("pass");
    expect(checks[0]?.record_id).toBe("lib:clean-tool");
  });

  it("is ok when nothing blocks", () => {
    const checks = evaluateDependencyProposals([cleanRecord()], [{ name: "Clean Tool" }], {
      licensePolicy: "any",
    });
    const receipt = buildPreflightReceipt(checks);
    expect(receipt.ok).toBe(true);
    expect(receipt.blocking).toEqual([]);
    expect(receipt.warnings).toEqual([]);
    expect(receipt.catalog_version).toBeNull();
    expect(receipt.generated_at.length).toBeGreaterThan(0);
  });
});
