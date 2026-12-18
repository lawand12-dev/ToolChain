import { describe, expect, it } from "vitest";
import { parsePolicyText } from "./policy-loader";

describe("policy-loader", () => {
  it("parses toolchain.policy.yaml with org-level compliance and lock-in rules", () => {
    const yamlText = `
license_policy: no-copyleft
max_cvss_block: 7.5
required_compliance:
  - soc2_type2
  - iso27001
required_data_residency:
  - EU
max_lock_in: medium
approved_mcp_servers:
  - mcp:upstash-context7
banned_pricing_traps:
  - sso_tax
`;
    const res = parsePolicyText("toolchain.policy.yaml", yamlText);
    expect(res.errors).toEqual([]);
    expect(res.policy.license_policy).toBe("no-copyleft");
    expect(res.policy.required_compliance).toEqual(["soc2_type2", "iso27001"]);
    expect(res.policy.required_data_residency).toEqual(["EU"]);
    expect(res.policy.max_lock_in).toBe("medium");
    expect(res.policy.approved_mcp_servers).toEqual(["mcp:upstash-context7"]);
    expect(res.policy.banned_pricing_traps).toEqual(["sso_tax"]);
  });

  it("parses .toolchain/policy.json and reports invalid YAML cleanly without throwing", () => {
    const jsonRes = parsePolicyText(
      ".toolchain/policy.json",
      JSON.stringify({ max_lock_in: "low", block_ai_training_default: true }),
    );
    expect(jsonRes.errors).toEqual([]);
    expect(jsonRes.policy.max_lock_in).toBe("low");

    const badYaml = parsePolicyText("toolchain.policy.yaml", ":\n  - : [invalid");
    expect(badYaml.errors[0]).toMatch(/invalid YAML/);
  });
});
