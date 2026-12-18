import { describe, expect, it } from "vitest";
import { makeTestRecord } from "./make-test-record";
import { evaluatePolicyCompliance, parseRepoPolicy, validatePolicy } from "./policy";

describe("parseRepoPolicy", () => {
  it("parses a full valid policy", () => {
    const { policy, errors } = parseRepoPolicy(
      JSON.stringify({
        license_policy: "permissive-only",
        max_cvss_block: 7.5,
        allowed_registries: ["npm", "pypi"],
        forbidden_categories: ["crypto"],
        install_scripts: "block",
        min_package_age_days: 30,
        release_cooldown_days: 7,
      }),
    );
    expect(errors).toEqual([]);
    expect(policy).toEqual({
      license_policy: "permissive-only",
      max_cvss_block: 7.5,
      allowed_registries: ["npm", "pypi"],
      forbidden_categories: ["crypto"],
      install_scripts: "block",
      min_package_age_days: 30,
      release_cooldown_days: 7,
    });
  });

  it("leaves release_cooldown_days absent by default (0 = off at evaluation)", () => {
    const { policy, errors } = parseRepoPolicy("{}");
    expect(errors).toEqual([]);
    expect(policy).toEqual({});
    expect(policy.release_cooldown_days).toBeUndefined();
    expect(validatePolicy({})).toEqual([]);
  });

  it("never throws on invalid JSON and returns an empty policy with errors", () => {
    expect(() => parseRepoPolicy("{not json")).not.toThrow();
    const { policy, errors } = parseRepoPolicy("{not json");
    expect(policy).toEqual({});
    expect(errors.length).toBe(1);
    expect(errors[0]).toContain("invalid JSON");
  });

  it("rejects non-object JSON", () => {
    for (const text of ["[1,2]", "null", "42", '"str"']) {
      const { policy, errors } = parseRepoPolicy(text);
      expect(policy).toEqual({});
      expect(errors).toEqual(["policy: must be a JSON object"]);
    }
  });

  it("lists unknown keys but still applies known keys", () => {
    const { policy, errors } = parseRepoPolicy(
      JSON.stringify({ license_policy: "any", bogus_key: 1, other: "x" }),
    );
    expect(policy).toEqual({ license_policy: "any" });
    expect(errors).toContain("unknown key: bogus_key");
    expect(errors).toContain("unknown key: other");
  });

  it("reports a wrong-typed field and ignores only that field", () => {
    const { policy, errors } = parseRepoPolicy(
      JSON.stringify({ license_policy: "any", max_cvss_block: "high", install_scripts: "block" }),
    );
    expect(policy).toEqual({ license_policy: "any", install_scripts: "block" });
    expect(errors).toEqual(["max_cvss_block: must be a number between 0 and 10"]);
  });

  it("rejects invalid enum values per field", () => {
    const { policy, errors } = parseRepoPolicy(
      JSON.stringify({ license_policy: "strict", install_scripts: "yolo" }),
    );
    expect(policy).toEqual({});
    expect(errors).toContain("license_policy: must be one of permissive-only | no-copyleft | any");
    expect(errors).toContain("install_scripts: must be one of block | warn | allow");
  });

  it("rejects out-of-range numbers per field", () => {
    const { policy, errors } = parseRepoPolicy(
      JSON.stringify({
        max_cvss_block: 11,
        min_package_age_days: -1,
        release_cooldown_days: -0.5,
        license_policy: "any",
      }),
    );
    expect(policy).toEqual({ license_policy: "any" });
    expect(errors).toContain("max_cvss_block: must be a number between 0 and 10");
    expect(errors).toContain("min_package_age_days: must be a non-negative number");
    expect(errors).toContain("release_cooldown_days: must be a non-negative number");
  });

  it("rejects non-string-array registry/category fields and trims valid entries", () => {
    const bad = parseRepoPolicy(JSON.stringify({ allowed_registries: "npm" }));
    expect(bad.policy).toEqual({});
    expect(bad.errors).toEqual(["allowed_registries: must be an array of non-empty strings"]);

    const badEntries = parseRepoPolicy(JSON.stringify({ forbidden_categories: ["crypto", 3] }));
    expect(badEntries.policy).toEqual({});
    expect(badEntries.errors).toEqual([
      "forbidden_categories: must be an array of non-empty strings",
    ]);

    const good = parseRepoPolicy(
      JSON.stringify({ allowed_registries: [" npm "], forbidden_categories: [] }),
    );
    expect(good.errors).toEqual([]);
    expect(good.policy).toEqual({ allowed_registries: ["npm"], forbidden_categories: [] });
  });

  it("treats null field values as wrong type", () => {
    const { policy, errors } = parseRepoPolicy(JSON.stringify({ max_cvss_block: null }));
    expect(policy).toEqual({});
    expect(errors).toEqual(["max_cvss_block: must be a number between 0 and 10"]);
  });
});

describe("validatePolicy", () => {
  it("accepts a valid policy and an empty policy", () => {
    expect(validatePolicy({})).toEqual([]);
    expect(
      validatePolicy({
        license_policy: "no-copyleft",
        max_cvss_block: 9,
        allowed_registries: ["npm"],
        forbidden_categories: ["crypto"],
        install_scripts: "warn",
        min_package_age_days: 7,
        release_cooldown_days: 7,
      }),
    ).toEqual([]);
  });

  it("flags max_cvss_block outside 0..10", () => {
    expect(validatePolicy({ max_cvss_block: -0.1 })).toEqual([
      "max_cvss_block: must be a number between 0 and 10",
    ]);
    expect(validatePolicy({ max_cvss_block: 10.1 })).toEqual([
      "max_cvss_block: must be a number between 0 and 10",
    ]);
    expect(validatePolicy({ max_cvss_block: Number.NaN })).toEqual([
      "max_cvss_block: must be a number between 0 and 10",
    ]);
  });

  it("flags negative min_package_age_days and invalid enums", () => {
    const errors = validatePolicy({
      min_package_age_days: -5,
      license_policy: "strict" as never,
      install_scripts: "yolo" as never,
    });
    expect(errors).toContain("min_package_age_days: must be a non-negative number");
    expect(errors).toContain("license_policy: must be one of permissive-only | no-copyleft | any");
    expect(errors).toContain("install_scripts: must be one of block | warn | allow");
  });

  it("flags negative or non-finite release_cooldown_days", () => {
    expect(validatePolicy({ release_cooldown_days: -1 })).toEqual([
      "release_cooldown_days: must be a non-negative number",
    ]);
    expect(validatePolicy({ release_cooldown_days: Number.NaN })).toEqual([
      "release_cooldown_days: must be a non-negative number",
    ]);
    expect(validatePolicy({ release_cooldown_days: 0 })).toEqual([]);
  });

  it("flags malformed string arrays", () => {
    expect(validatePolicy({ allowed_registries: ["npm", ""] })).toEqual([
      "allowed_registries: must be an array of non-empty strings",
    ]);
    expect(validatePolicy({ forbidden_categories: "crypto" as never })).toEqual([
      "forbidden_categories: must be an array of non-empty strings",
    ]);
  });

  it("parses and validates .toolchain.json team policy-as-code fields and locked decisions", () => {
    const raw = JSON.stringify({
      ecosystem: "rust",
      runtime_target: "cloudflare-workers",
      require_official_mcp: true,
      block_ai_training_default: true,
      allowlist: ["tech:tokio", "tech:serde"],
      blocklist: ["tech:legacy-orm"],
      decisions: [
        {
          layer: "issue-project-tracking",
          chosen_id: "tech:linear",
          rejected_ids: ["tech:jira"],
          rationale: "Fast startup workflow with zero admin overhead.",
          decided_at: "2026-12-16",
          adr_path: "docs/adr/20261216-choose-linear-over-jira.md",
        },
      ],
    });
    const { policy, errors } = parseRepoPolicy(raw);
    expect(errors).toEqual([]);
    expect(policy.ecosystem).toBe("rust");
    expect(policy.runtime_target).toBe("cloudflare-workers");
    expect(policy.require_official_mcp).toBe(true);
    expect(policy.block_ai_training_default).toBe(true);
    expect(policy.blocklist).toEqual(["tech:legacy-orm"]);
    expect(policy.decisions?.[0]?.rejected_ids).toEqual(["tech:jira"]);
    expect(validatePolicy(policy)).toEqual([]);
  });

  it("evaluates stack compliance against org policy rules (CI PR gate)", () => {
    const mcpBad = makeTestRecord({
      id: "mcp:unapproved",
      name: "Unapproved MCP",
      kind: "mcp_server",
      license: { spdx: "GPL-3.0-only", status: "verified", evidence_ids: [] },
      lock_in: { level: "high" },
      operations: { ai_training_opt_out: "trains_by_default" },
    });
    const mcpGood = makeTestRecord({
      id: "mcp:approved",
      name: "Approved MCP",
      kind: "mcp_server",
      license: { spdx: "MIT", status: "verified", evidence_ids: [] },
      lock_in: { level: "low" },
      operations: {
        compliance_certifications: ["soc2_type2"],
        data_residency_regions: ["EU"],
        ai_training_opt_out: "default_off",
      },
    });
    const report = evaluatePolicyCompliance([mcpBad, mcpGood], ["mcp:unapproved", "mcp:approved"], {
      license_policy: "no-copyleft",
      approved_mcp_servers: ["mcp:approved"],
      block_ai_training_default: true,
      max_lock_in: "medium",
      required_compliance: ["soc2_type2"],
      required_data_residency: ["EU"],
    });
    expect(report.passed).toBe(false);
    expect(report.violations.map((v) => v.rule)).toEqual(
      expect.arrayContaining([
        "license_policy",
        "approved_mcp_servers",
        "block_ai_training_default",
        "max_lock_in",
      ]),
    );
    const passReport = evaluatePolicyCompliance([mcpGood], ["mcp:approved"], {
      license_policy: "permissive-only",
      approved_mcp_servers: ["mcp:approved"],
      block_ai_training_default: true,
      max_lock_in: "medium",
      required_compliance: ["soc2_type2"],
      required_data_residency: ["EU"],
    });
    expect(passReport.passed).toBe(true);
    expect(passReport.violations).toEqual([]);
  });
});
