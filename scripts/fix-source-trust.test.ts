import { describe, expect, it } from "vitest";
import { remediateFrontmatter } from "./fix-source-trust";

describe("remediateFrontmatter", () => {
  it("reclassifies registries to tier2, denied domains to tier4, deduplicates evidence, and rewires refs", () => {
    const res = remediateFrontmatter({
      id: "tech:demo",
      record_revision: 2,
      verification: {
        status: "verified",
        last_verified_at: "2026-12-01",
        review_interval_days: 90,
      },
      fit: {
        use_when: [{ statement: "Use for tests.", evidence_ids: ["ev-001", "ev-004"] }],
        avoid_when: [{ statement: "Avoid otherwise.", evidence_ids: ["ev-004"] }],
      },
      evidence: [
        {
          id: "ev-001",
          claim: "Official docs claim.",
          source_url: "https://demo.dev/docs",
          source_tier: "tier1_official_primary",
          observed_at: "2026-12-01",
        },
        {
          id: "ev-002",
          claim: "Published on npm.",
          source_url: "https://www.npmjs.com/package/demo",
          source_tier: "tier1_official_primary",
          observed_at: "2026-12-01",
        },
        {
          id: "ev-003",
          claim: "YC profile.",
          source_url: "https://www.ycombinator.com/companies/demo",
          source_tier: "tier1_official_primary",
          observed_at: "2026-12-01",
        },
        {
          id: "ev-004",
          claim: "Official docs claim.",
          source_url: "https://demo.dev/docs/",
          source_tier: "tier1_official_primary",
          observed_at: "2026-12-01",
        },
      ],
    });

    expect(res.changed).toBe(true);
    expect(res.reclassifiedRegistries).toBe(1);
    expect(res.reclassifiedDenied).toBe(1);
    expect(res.deduplicatedEntries).toBe(1);
    expect(res.frontmatter["record_revision"]).toBe(3);

    const evidence = res.frontmatter["evidence"] as { id: string; source_tier: string }[];
    expect(evidence.map((e) => e.id)).toEqual(["ev-001", "ev-002", "ev-003"]);
    expect(evidence[1]?.source_tier).toBe("tier2_registry_advisory");
    expect(evidence[2]?.source_tier).toBe("tier4_community_unverified");

    const fit = res.frontmatter["fit"] as {
      use_when: { evidence_ids: string[] }[];
      avoid_when: { evidence_ids: string[] }[];
    };
    expect(fit.use_when[0]?.evidence_ids).toEqual(["ev-001"]);
    expect(fit.avoid_when[0]?.evidence_ids).toEqual(["ev-001"]);
  });

  it("downgrades verified to partially_verified if no tier1 evidence remains", () => {
    const res = remediateFrontmatter({
      id: "tech:yc-only",
      record_revision: 1,
      verification: {
        status: "verified",
        last_verified_at: "2026-12-01",
        review_interval_days: 90,
      },
      evidence: [
        {
          id: "ev-001",
          claim: "YC profile only.",
          source_url: "https://www.ycombinator.com/companies/yc-only",
          source_tier: "tier1_official_primary",
          observed_at: "2026-12-01",
        },
      ],
    });
    expect(res.changed).toBe(true);
    const ver = res.frontmatter["verification"] as { status: string };
    expect(ver.status).toBe("partially_verified");
  });
});
