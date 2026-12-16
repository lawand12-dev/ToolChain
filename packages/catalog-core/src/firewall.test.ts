import { describe, expect, it } from "vitest";
import { buildPreflightReceipt, evaluateDependencyProposals, maintenanceRiskFor } from "./firewall";
import { makeTestRecord } from "./make-test-record";
import { parseRepoPolicy } from "./policy";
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

describe("evaluateDependencyProposals with repo policy", () => {
  const mplRecord = () =>
    cleanRecord({
      id: "lib:mpl-tool",
      name: "MPL Tool",
      license: { spdx: "MPL-2.0", status: "verified", evidence_ids: [] },
    });

  it("applies policy license_policy, but explicit licensePolicy wins", () => {
    const [policyBlocked] = evaluateDependencyProposals([mplRecord()], [{ name: "MPL Tool" }], {
      policy: { license_policy: "permissive-only" },
    });
    expect(policyBlocked?.verdict).toBe("block");
    expect(policyBlocked?.reason_codes).toContain("license-policy");

    const [explicitAllowed] = evaluateDependencyProposals([mplRecord()], [{ name: "MPL Tool" }], {
      policy: { license_policy: "permissive-only" },
      licensePolicy: "any",
    });
    expect(explicitAllowed?.verdict).toBe("pass");

    const [policyAllowed] = evaluateDependencyProposals([mplRecord()], [{ name: "MPL Tool" }], {
      policy: { license_policy: "any" },
    });
    expect(policyAllowed?.verdict).toBe("pass");
  });

  it("applies policy max_cvss_block, but explicit maxCvssBlock wins", () => {
    const record = cleanRecord({
      security: {
        advisories: [{ id: "CVE-9.8", severity: "critical", cvss_score: 9.8 }],
      },
    });
    const [policyBlocked] = evaluateDependencyProposals([record], [{ name: "Clean Tool" }], {
      policy: { license_policy: "any", max_cvss_block: 9.5 },
    });
    expect(policyBlocked?.verdict).toBe("block");
    expect(policyBlocked?.reason_codes).toContain("known-vulnerable");

    const [policyRelaxed] = evaluateDependencyProposals([record], [{ name: "Clean Tool" }], {
      policy: { license_policy: "any", max_cvss_block: 10 },
    });
    expect(policyRelaxed?.verdict).toBe("pass");

    const [explicitBlocked] = evaluateDependencyProposals([record], [{ name: "Clean Tool" }], {
      policy: { license_policy: "any", max_cvss_block: 10 },
      maxCvssBlock: 9,
    });
    expect(explicitBlocked?.verdict).toBe("block");
  });

  it("falls back to defaults when policy omits license/CVSS", () => {
    const agpl = cleanRecord({
      id: "lib:agpl-tool",
      name: "AGPL Tool",
      license: { spdx: "AGPL-3.0-only", status: "verified", evidence_ids: [] },
    });
    const [check] = evaluateDependencyProposals([agpl], [{ name: "AGPL Tool" }], {
      policy: { allowed_registries: ["npm"] },
    });
    // Default no-copyleft blocks AGPL; absent registry is only an unknown code,
    // hidden behind the block verdict.
    expect(check?.verdict).toBe("block");
    expect(check?.reason_codes).toEqual(["license-policy"]);
  });

  it("blocks forbidden primary_category/subcategory (case-insensitive)", () => {
    const record = cleanRecord({ primary_category: "database", subcategory: "sql" });
    const [bySubcategory] = evaluateDependencyProposals([record], [{ name: "Clean Tool" }], {
      policy: { license_policy: "any", forbidden_categories: ["SQL"] },
    });
    expect(bySubcategory?.verdict).toBe("block");
    expect(bySubcategory?.reason_codes).toContain("policy-category");

    const [byPrimary] = evaluateDependencyProposals([record], [{ name: "Clean Tool" }], {
      policy: { license_policy: "any", forbidden_categories: ["database"] },
    });
    expect(byPrimary?.verdict).toBe("block");
    expect(byPrimary?.reason_codes).toContain("policy-category");

    const [allowed] = evaluateDependencyProposals([record], [{ name: "Clean Tool" }], {
      policy: { license_policy: "any", forbidden_categories: ["crypto"] },
    });
    expect(allowed?.verdict).toBe("pass");
  });

  it("blocks a disallowed registry and passes an allowed one", () => {
    const record = cleanRecord();
    const [blocked] = evaluateDependencyProposals(
      [record],
      [{ name: "Clean Tool", registry: "pypi" }],
      { policy: { license_policy: "any", allowed_registries: ["npm"] } },
    );
    expect(blocked?.verdict).toBe("block");
    expect(blocked?.reason_codes).toContain("policy-registry");

    const [allowed] = evaluateDependencyProposals(
      [record],
      [{ name: "Clean Tool", registry: "NPM" }],
      { policy: { license_policy: "any", allowed_registries: ["npm"] } },
    );
    expect(allowed?.verdict).toBe("pass");

    const [unlisted] = evaluateDependencyProposals(
      [record],
      [{ name: "Clean Tool", registry: "pypi" }],
      { policy: { license_policy: "any" } },
    );
    expect(unlisted?.verdict).toBe("pass");
  });

  it("marks an absent registry unknown only when the policy lists registries", () => {
    const record = cleanRecord();
    const [unknown] = evaluateDependencyProposals([record], [{ name: "Clean Tool" }], {
      policy: { license_policy: "any", allowed_registries: ["npm"] },
    });
    expect(unknown?.verdict).toBe("unknown");
    expect(unknown?.reason_codes).toContain("policy-registry-unknown");

    const [noList] = evaluateDependencyProposals([record], [{ name: "Clean Tool" }], {
      policy: { license_policy: "any", allowed_registries: [] },
    });
    expect(noList?.verdict).toBe("pass");
  });

  it("blocks, warns, or allows install scripts per policy", () => {
    const record = cleanRecord();
    const [blocked] = evaluateDependencyProposals(
      [record],
      [{ name: "Clean Tool", install_scripts: true }],
      { policy: { license_policy: "any", install_scripts: "block" } },
    );
    expect(blocked?.verdict).toBe("block");
    expect(blocked?.reason_codes).toContain("policy-install-scripts");

    const [warned] = evaluateDependencyProposals(
      [record],
      [{ name: "Clean Tool", install_scripts: true }],
      { policy: { license_policy: "any", install_scripts: "warn" } },
    );
    expect(warned?.verdict).toBe("unknown");
    expect(warned?.reason_codes).toContain("policy-install-scripts");

    const [allowed] = evaluateDependencyProposals(
      [record],
      [{ name: "Clean Tool", install_scripts: true }],
      { policy: { license_policy: "any", install_scripts: "allow" } },
    );
    expect(allowed?.verdict).toBe("pass");

    const [noScripts] = evaluateDependencyProposals(
      [record],
      [{ name: "Clean Tool", install_scripts: false }],
      { policy: { license_policy: "any", install_scripts: "block" } },
    );
    expect(noScripts?.verdict).toBe("pass");
  });

  it("flags packages younger than min_package_age_days as unknown, never block", () => {
    const record = cleanRecord();
    const [young] = evaluateDependencyProposals([record], [{ name: "Clean Tool", age_days: 5 }], {
      policy: { license_policy: "any", min_package_age_days: 30 },
    });
    expect(young?.verdict).toBe("unknown");
    expect(young?.reason_codes).toContain("policy-package-age");

    const [oldEnough] = evaluateDependencyProposals(
      [record],
      [{ name: "Clean Tool", age_days: 30 }],
      { policy: { license_policy: "any", min_package_age_days: 30 } },
    );
    expect(oldEnough?.verdict).toBe("pass");

    const [noAge] = evaluateDependencyProposals([record], [{ name: "Clean Tool" }], {
      policy: { license_policy: "any", min_package_age_days: 30 },
    });
    // Missing age under a min-age policy is unknown, not safe (matches the
    // registry/cooldown branches).
    expect(noAge?.verdict).toBe("unknown");
    expect(noAge?.reason_codes).toContain("policy-package-age");
  });

  it("applies proposal-only policy rules to unresolved proposals", () => {
    const [blocked] = evaluateDependencyProposals(
      [cleanRecord()],
      [{ name: "nonexistent-xyz", registry: "pypi" }],
      { policy: { allowed_registries: ["npm"] } },
    );
    expect(blocked?.verdict).toBe("block");
    expect(blocked?.reason_codes).toEqual(["policy-registry"]);
    expect(blocked?.record_id).toBeNull();

    const [unknown] = evaluateDependencyProposals([cleanRecord()], [{ name: "nonexistent-xyz" }], {
      policy: { allowed_registries: ["npm"] },
    });
    expect(unknown?.verdict).toBe("unknown");
    expect(unknown?.reason_codes).toEqual(["not-in-catalog", "policy-registry-unknown"]);
  });

  it("survives malformed policy text: parse never throws, defaults apply", () => {
    let parsed = parseRepoPolicy("{not json");
    expect(() => {
      parsed = parseRepoPolicy("{not json");
    }).not.toThrow();
    expect(parsed.errors.length).toBeGreaterThan(0);
    expect(parsed.policy).toEqual({});

    const [check] = evaluateDependencyProposals([mplRecord()], [{ name: "MPL Tool" }], {
      policy: parsed.policy,
    });
    // Empty policy -> defaults (no-copyleft): MPL-2.0 is not copyleft by the
    // AGPL/GPL/SSPL rule, so it passes.
    expect(check?.verdict).toBe("pass");
  });
});

describe("release cooldown policy", () => {
  const now = "2026-12-12";

  it("blocks a release younger than release_cooldown_days with actionable detail", () => {
    const [check] = evaluateDependencyProposals(
      [cleanRecord()],
      [{ name: "Clean Tool", version: "2.1.0", published_at: "2026-12-10" }],
      { policy: { license_policy: "any", release_cooldown_days: 7 }, now },
    );
    expect(check?.verdict).toBe("block");
    expect(check?.reason_codes).toContain("fresh-release");
    expect(check?.note).toContain("7-day release cooldown");
    expect(check?.note).toContain("wait for the cooldown");
    expect(check?.note).toContain("verify the release");
  });

  it("passes a release at or older than the cooldown boundary", () => {
    const [atBoundary] = evaluateDependencyProposals(
      [cleanRecord()],
      [{ name: "Clean Tool", published_at: "2026-12-05" }],
      { policy: { license_policy: "any", release_cooldown_days: 7 }, now },
    );
    expect(atBoundary?.verdict).toBe("pass");
    expect(atBoundary?.reason_codes).toEqual([]);

    const [older] = evaluateDependencyProposals(
      [cleanRecord()],
      [{ name: "Clean Tool", published_at: "2026-11-01" }],
      { policy: { license_policy: "any", release_cooldown_days: 7 }, now },
    );
    expect(older?.verdict).toBe("pass");
  });

  it("blocks a future publish date as fresh", () => {
    const [check] = evaluateDependencyProposals(
      [cleanRecord()],
      [{ name: "Clean Tool", published_at: "2027-01-01" }],
      { policy: { license_policy: "any", release_cooldown_days: 7 }, now },
    );
    expect(check?.verdict).toBe("block");
    expect(check?.reason_codes).toContain("fresh-release");
  });

  it("warns fresh-release-unknown when published_at is missing", () => {
    const [resolved] = evaluateDependencyProposals([cleanRecord()], [{ name: "Clean Tool" }], {
      policy: { license_policy: "any", release_cooldown_days: 7 },
      now,
    });
    expect(resolved?.verdict).toBe("unknown");
    expect(resolved?.reason_codes).toContain("fresh-release-unknown");
    expect(resolved?.note).toContain("cannot verify the 7-day release cooldown");
    expect(resolved?.note).toContain("unknown is not proof of safety");

    const [unresolved] = evaluateDependencyProposals(
      [cleanRecord()],
      [{ name: "nonexistent-xyz" }],
      { policy: { release_cooldown_days: 7 }, now },
    );
    expect(unresolved?.verdict).toBe("unknown");
    expect(unresolved?.reason_codes).toEqual(["not-in-catalog", "fresh-release-unknown"]);
    expect(unresolved?.note).toContain("not in catalog");
    expect(unresolved?.note).toContain("cooldown cannot be verified");
  });

  it("treats invalid or non-string publish dates as unknown, never throws", () => {
    for (const publishedAt of [
      "not-a-date",
      "2026-02-31",
      "2026-13-01",
      "",
      null,
      12345 as never,
    ]) {
      const run = () =>
        evaluateDependencyProposals(
          [cleanRecord()],
          [{ name: "Clean Tool", published_at: publishedAt }],
          { policy: { license_policy: "any", release_cooldown_days: 7 }, now },
        );
      expect(run).not.toThrow();
      const [check] = run();
      expect(check?.verdict).toBe("unknown");
      expect(check?.reason_codes).toContain("fresh-release-unknown");
    }
  });

  it("stays off when release_cooldown_days is absent, zero, or invalid", () => {
    for (const policy of [
      { license_policy: "any" as const },
      { license_policy: "any" as const, release_cooldown_days: 0 },
      { license_policy: "any" as const, release_cooldown_days: -1 },
    ]) {
      const [check] = evaluateDependencyProposals(
        [cleanRecord()],
        [{ name: "Clean Tool", published_at: "2026-12-11" }],
        { policy, now },
      );
      expect(check?.verdict).toBe("pass");
      expect(check?.reason_codes).toEqual([]);
    }
  });

  it("flags missing age under min_package_age_days as unknown", () => {
    // Young by age_days still warns under min_package_age_days, even with an
    // old publish date; publish data alone never computes age.
    const [young] = evaluateDependencyProposals(
      [cleanRecord()],
      [{ name: "Clean Tool", age_days: 5, published_at: "2020-01-01" }],
      { policy: { license_policy: "any", min_package_age_days: 30 } },
    );
    expect(young?.verdict).toBe("unknown");
    expect(young?.reason_codes).toContain("policy-package-age");

    // No age_days: missing age under a min-age policy is unknown, not safe.
    const [noAge] = evaluateDependencyProposals(
      [cleanRecord()],
      [{ name: "Clean Tool", published_at: "2026-12-11" }],
      { policy: { license_policy: "any", min_package_age_days: 30 }, now },
    );
    expect(noAge?.verdict).toBe("unknown");
    expect(noAge?.reason_codes).toContain("policy-package-age");
  });

  it("counts a fresh release as blocking in the preflight receipt", () => {
    const checks = evaluateDependencyProposals(
      [cleanRecord()],
      [{ name: "Clean Tool", published_at: "2026-12-11" }, { name: "nonexistent-xyz" }],
      { policy: { license_policy: "any", release_cooldown_days: 7 }, now },
    );
    const receipt = buildPreflightReceipt(checks, { generatedAt: now });
    expect(receipt.ok).toBe(false);
    expect(receipt.blocking[0]?.reason_codes).toContain("fresh-release");
    expect(receipt.warnings[0]?.reason_codes).toEqual(["not-in-catalog", "fresh-release-unknown"]);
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

  it("distinguishes OSV-checked clean records from unchecked records and resolves crates", () => {
    const checkedClean = cleanRecord({
      id: "tech:tokio-like",
      name: "Tokio Like",
      external_ids: { crates_crate: "tokio-like" },
      security: {
        advisories: [],
        advisories_checked_at: "2026-12-16",
      },
    });
    const [check] = evaluateDependencyProposals([checkedClean], [{ name: "tokio-like" }], {
      licensePolicy: "any",
    });
    expect(check?.verdict).toBe("pass");
    expect(check?.record_id).toBe("tech:tokio-like");
    expect(check?.advisories).toEqual([]);
    expect(check?.max_cvss).toBe(0);
    expect(check?.advisories_checked_at).toBe("2026-12-16");
  });

  it("enforces .toolchain.json blocklist, ecosystem, runtime_target, AI training, official MCP, and locked decisions", () => {
    const nodeNative = cleanRecord({
      id: "tech:sharp-like",
      name: "Sharp Like",
      target_ecosystems: ["javascript-typescript"],
      runtime_targets: ["node"],
      security: { requires_native_build: true },
    });
    const noMcpTrains = cleanRecord({
      id: "tech:leaky-saas",
      name: "Leaky SaaS",
      target_ecosystems: ["polyglot"],
      agent_access: { mcp_official: false },
      operations: { ai_training_opt_out: "trains_by_default" },
    });
    const rejectedTool = cleanRecord({
      id: "tech:jira",
      name: "Jira",
      target_ecosystems: ["polyglot"],
    });

    const policy = {
      ecosystem: "rust",
      runtime_target: "cloudflare-workers",
      require_official_mcp: true,
      block_ai_training_default: true,
      blocklist: ["banned-pkg"],
      decisions: [{ layer: "tracking", chosen_id: "tech:linear", rejected_ids: ["tech:jira"] }],
    };

    const checks = evaluateDependencyProposals(
      [nodeNative, noMcpTrains, rejectedTool],
      [
        { name: "banned-pkg" },
        { id: "tech:sharp-like", name: "Sharp Like" },
        { id: "tech:leaky-saas", name: "Leaky SaaS" },
        { id: "tech:jira", name: "Jira" },
      ],
      { licensePolicy: "any", policy },
    );

    expect(checks[0]?.verdict).toBe("block");
    expect(checks[0]?.reason_codes).toContain("policy-blocklist");

    expect(checks[1]?.verdict).toBe("block");
    expect(checks[1]?.reason_codes).toContain("policy-ecosystem");
    expect(checks[1]?.reason_codes).toContain("policy-runtime-target");

    expect(checks[2]?.verdict).toBe("block");
    expect(checks[2]?.reason_codes).toContain("policy-ai-training");
    expect(checks[2]?.reason_codes).toContain("policy-official-mcp");

    expect(checks[3]?.verdict).toBe("block");
    expect(checks[3]?.reason_codes).toContain("policy-decision-conflict");
  });
});
