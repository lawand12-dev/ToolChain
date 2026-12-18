import { describe, expect, it } from "vitest";
import { buildEvidenceDispute } from "./dispute.js";
import { makeTestRecord } from "./make-test-record.js";

describe("buildEvidenceDispute", () => {
  const sample = makeTestRecord({
    id: "tech:linear",
    name: "Linear",
    links: {
      official_site: "https://linear.app",
      pricing: "https://linear.app/pricing",
    },
    evidence: [
      {
        id: "ev-001",
        claim: "Official site overview.",
        source_url: "https://linear.app",
        source_type: "official_documentation",
        source_tier: "tier1_official_primary",
        scope: {},
        observed_at: "2026-12-01",
        verification: "verified_from_official_source",
        confidence: "high",
      },
    ],
  });

  it("accepts a valid Tier 1 official source and emits next ev-002 YAML + PR markdown", () => {
    const res = buildEvidenceDispute(sample, {
      field: "pricing.pricing_traps",
      claim: "SAML SSO is now included in the Business tier as of December 2026.",
      source_url: "https://linear.app/pricing",
      authority_type: "observed",
      resolved: true,
      observed_at: "2026-12-18",
    });
    expect(res.valid).toBe(true);
    expect(res.trust_issues).toEqual([]);
    expect(res.evidence_snippet.id).toBe("ev-002");
    expect(res.suggested_branch).toBe("fix/dispute-tech-linear-pricing-pricing-traps");
    expect(res.markdown_pr_body).toContain("Mark trap/regret resolved");
    expect(res.markdown_pr_body).toContain("id: ev-002");
  });

  it("blocks denied domains (ST-01) and URL shorteners (ST-02) immediately", () => {
    const g2 = buildEvidenceDispute(sample, {
      field: "pricing.summary",
      claim: "Review site claims Linear costs $10 per seat.",
      source_url: "https://www.g2.com/products/linear/pricing",
      observed_at: "2026-12-18",
    });
    expect(g2.valid).toBe(false);
    expect(g2.trust_issues.map((i) => i.rule)).toContain("ST-01:denied_source_domain");

    const shortener = buildEvidenceDispute(sample, {
      field: "pricing.summary",
      claim: "Shortened link to pricing update.",
      source_url: "https://bit.ly/linear-price",
      observed_at: "2026-12-18",
    });
    expect(shortener.valid).toBe(false);
    expect(shortener.trust_issues.map((i) => i.rule)).toContain("ST-02:url_shortener");
  });
});
