import { describe, expect, it } from "vitest";
import { buildFounderStackAudit, formatFounderAuditMarkdown } from "./founder-audit.js";
import { makeTestRecord } from "./make-test-record.js";

describe("buildFounderStackAudit", () => {
  const postgres = makeTestRecord({
    id: "tech:postgresql",
    name: "PostgreSQL",
    kind: "database_engine",
    license: { spdx: "PostgreSQL", status: "verified", evidence_ids: ["ev-001"] },
    pricing: {
      model: "open_source_free",
      status: "verified",
      summary: "Open-source self-hosted.",
      cost_checkpoints: { mvp_usd_month: 0, startup_usd_month: 100, enterprise_usd_month: 1200 },
    },
    lock_in: { level: "low", self_hostable: true, export_formats: ["sql"] },
    capabilities: [
      {
        slug: "pgvector",
        name: "pgvector Similarity Search",
        docs_url: "https://github.com/pgvector/pgvector",
        can_replace: ["tech:pinecone"],
        evidence_id: "ev-001",
      },
    ],
  });

  const pinecone = makeTestRecord({
    id: "tech:pinecone",
    name: "Pinecone",
    kind: "cloud_service",
    delivery_model: "closed_source_saas",
    license: { spdx: "Proprietary", status: "verified", evidence_ids: ["ev-001"] },
    pricing: {
      model: "usage_based",
      status: "verified",
      summary: "Serverless vector storage.",
      pricing_traps: ["sso_tax", "egress_fees"],
      scale_cost_warning: "High-dimension index replication spikes above 50M vectors.",
      cost_checkpoints: { mvp_usd_month: 0, startup_usd_month: 250, enterprise_usd_month: 3500 },
    },
    lock_in: { level: "high", self_hostable: false },
    human_fit: {
      talent_pool_liquidity: "niche",
      geo_availability: "us_eu_only",
      restricted_regions: ["Non-US/EU regions"],
    },
    operations: {
      compliance_certifications: ["soc2_type2"],
      data_residency_regions: ["US"],
      ai_training_opt_out: "default_off",
    },
    unknowns: ["Custom enterprise SLA credits undisclosed."],
  });

  it("produces 3-stage cost checkpoints, 1-way doors, consolidation, geo/talent, and policy checks", () => {
    const audit = buildFounderStackAudit(
      [postgres, pinecone],
      ["tech:postgresql", "tech:pinecone", "tech:unknown-tool"],
      {
        policy: {
          required_compliance: ["soc2_type2"],
          required_data_residency: ["EU"],
          max_lock_in: "medium",
          banned_pricing_traps: ["sso_tax"],
        },
      },
    );

    expect(audit.stack_ids).toEqual(["tech:postgresql", "tech:pinecone"]);
    expect(audit.missing_ids).toEqual(["tech:unknown-tool"]);
    expect(audit.checkpoint_totals_usd_month).toEqual({
      mvp: 0,
      startup: 350,
      enterprise: 4700,
      tools_with_checkpoints: 2,
    });
    expect(audit.one_way_doors).toHaveLength(2);
    expect(audit.consolidation_opportunities).toHaveLength(1);
    expect(audit.consolidation_opportunities[0]?.replaces_id).toBe("tech:pinecone");
    expect(audit.geo_and_talent_risks).toHaveLength(1);
    expect(audit.policy_compliance?.passed).toBe(false);
    expect(audit.policy_compliance?.violations.map((v) => v.rule)).toEqual(
      expect.arrayContaining(["required_data_residency", "max_lock_in", "banned_pricing_traps"]),
    );

    const md = formatFounderAuditMarkdown(audit);
    expect(md).toContain("# Founder Stack Diagnostic");
    expect(md).toContain("Verified 3-stage checkpoints");
    expect(md).toContain("## 2. One-Way Doors & Escape Hatches");
    expect(md).toContain("## 3. Consolidation (You Already Own This)");
    expect(md).toContain("## 4. Geo Availability & Hiring Liquidity Risks");
    expect(md).toContain("## 6. Org Policy Violations");
  });
});
