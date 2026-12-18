import { describe, expect, it } from "vitest";
import { auditEvidenceTrust, collectRecordDomains, extractBaseDomain } from "./source-trust.js";
import type { CatalogRecord } from "./types.js";

function makeRecord(overrides: Partial<CatalogRecord> = {}): CatalogRecord {
  return {
    schema_version: "2.0.0",
    id: "tech:example",
    kind: "framework",
    name: "Example",
    summary: "Example framework for unit tests.",
    links: {
      official_site: "https://example.dev",
      documentation: "https://docs.example.dev",
      repository: "https://github.com/example-org/example",
    },
    verification: {
      status: "verified",
      last_verified_at: "2026-12-15",
      review_interval_days: 90,
    },
    evidence: [
      {
        id: "ev-001",
        claim: "Official site documents core framework features.",
        source_url: "https://docs.example.dev/getting-started",
        source_type: "official_documentation",
        source_tier: "tier1_official_primary",
        scope: {},
        observed_at: "2026-12-15",
        verification: "verified_from_official_source",
        confidence: "high",
      },
    ],
    ...overrides,
  } as CatalogRecord;
}

describe("source-trust rules (ST-01 through ST-07)", () => {
  it("extracts registrable base domains including multi-part SLDs", () => {
    expect(extractBaseDomain("https://docs.nextjs.org/app")).toBe("nextjs.org");
    expect(extractBaseDomain("https://www.ycombinator.com/companies/foo")).toBe("ycombinator.com");
    expect(extractBaseDomain("https://docs.example.co.uk/guide")).toBe("example.co.uk");
  });

  it("passes a clean record with valid Tier 1 official docs and repo sources", () => {
    const issues = auditEvidenceTrust(makeRecord(), { today: "2026-12-16" });
    expect(issues).toEqual([]);
  });

  it("rejects directories, social sites, and blogs in Tier 1/2 (ST-01)", () => {
    const rec = makeRecord({
      evidence: [
        {
          id: "ev-001",
          claim: "YC directory lists startup in S25 batch.",
          source_url: "https://www.ycombinator.com/companies/example",
          source_type: "official_documentation",
          source_tier: "tier1_official_primary",
          scope: {},
          observed_at: "2026-12-15",
          verification: "verified_from_official_source",
          confidence: "high",
        },
        {
          id: "ev-002",
          claim: "Medium article praising the framework.",
          source_url: "https://medium.com/@author/example-review",
          source_type: "community_source",
          source_tier: "tier2_registry_advisory",
          scope: {},
          observed_at: "2026-12-15",
          verification: "community_report",
          confidence: "low",
        },
      ],
    });
    const issues = auditEvidenceTrust(rec, { today: "2026-12-16" });
    const rules = issues.map((i) => i.rule);
    expect(rules).toContain("ST-01:denied_source_domain");
    expect(rules).toContain("ST-05:verified_without_tier1");
  });

  it("allows a denied domain when the record describes that platform itself", () => {
    const devto = makeRecord({
      id: "tech:devto",
      links: {
        official_site: "https://dev.to",
        documentation: "https://developers.forem.com/api",
        repository: "https://github.com/forem/forem",
      },
      evidence: [
        {
          id: "ev-001",
          claim: "DEV Community official platform homepage.",
          source_url: "https://dev.to/about",
          source_type: "official_documentation",
          source_tier: "tier1_official_primary",
          scope: {},
          observed_at: "2026-12-15",
          verification: "verified_from_official_source",
          confidence: "high",
        },
      ],
    });
    expect(auditEvidenceTrust(devto, { today: "2026-12-16" })).toEqual([]);
  });

  it("rejects URL shorteners, non-HTTPS sources, and warns on tracking params (ST-02)", () => {
    const rec = makeRecord({
      evidence: [
        {
          id: "ev-001",
          claim: "Official docs with tracking parameters.",
          source_url: "https://docs.example.dev/guide?utm_source=twitter",
          source_type: "official_documentation",
          source_tier: "tier1_official_primary",
          scope: {},
          observed_at: "2026-12-15",
          verification: "verified_from_official_source",
          confidence: "high",
        },
        {
          id: "ev-002",
          claim: "Shortened release link.",
          source_url: "https://bit.ly/example-release",
          source_type: "official_documentation",
          source_tier: "tier1_official_primary",
          scope: {},
          observed_at: "2026-12-15",
          verification: "verified_from_official_source",
          confidence: "high",
        },
        {
          id: "ev-003",
          claim: "Insecure HTTP link.",
          source_url: "http://example.dev/docs",
          source_type: "official_documentation",
          source_tier: "tier1_official_primary",
          scope: {},
          observed_at: "2026-12-15",
          verification: "verified_from_official_source",
          confidence: "high",
        },
      ],
    });
    const rules = auditEvidenceTrust(rec, { today: "2026-12-16" }).map((i) => i.rule);
    expect(rules).toContain("ST-02:tracking_params");
    expect(rules).toContain("ST-02:url_shortener");
    expect(rules).toContain("ST-02:non_https_source");
  });

  it("rejects package registries and advisory DBs mislabeled as Tier 1 (ST-03)", () => {
    const rec = makeRecord({
      evidence: [
        {
          id: "ev-001",
          claim: "npm registry shows version 2.0.0.",
          source_url: "https://registry.npmjs.org/example",
          source_type: "package_registry",
          source_tier: "tier1_official_primary",
          scope: {},
          observed_at: "2026-12-15",
          verification: "verified_from_registry",
          confidence: "high",
        },
      ],
    });
    const rules = auditEvidenceTrust(rec, { today: "2026-12-16" }).map((i) => i.rule);
    expect(rules).toContain("ST-03:registry_mislabeled_tier1");
    expect(rules).toContain("ST-05:verified_without_tier1");
  });

  it("warns on unrelated third-party domain in Tier 1 unless cited for a relationship target (ST-04)", () => {
    const rec = makeRecord({
      relationships: [
        {
          target_id: "tech:zod",
          relation: "alternative_to",
          status: "verified",
          evidence_ids: ["ev-002"],
        },
      ],
      evidence: [
        {
          id: "ev-001",
          claim: "Official docs cover API surface.",
          source_url: "https://docs.example.dev/api",
          source_type: "official_documentation",
          source_tier: "tier1_official_primary",
          scope: {},
          observed_at: "2026-12-15",
          verification: "verified_from_official_source",
          confidence: "high",
        },
        {
          id: "ev-002",
          claim: "Zod provides an alternative TypeScript-first schema validation model.",
          source_url: "https://zod.dev/",
          source_type: "official_documentation",
          source_tier: "tier1_official_primary",
          scope: {},
          observed_at: "2026-12-15",
          verification: "verified_from_official_source",
          confidence: "high",
        },
      ],
    });
    // Without target map, zod.dev triggers ST-04 warning
    const withoutMap = auditEvidenceTrust(rec, { today: "2026-12-16" });
    expect(withoutMap.map((i) => i.rule)).toContain("ST-04:third_party_mislabeled_tier1");

    // With target map containing tech:zod -> zod.dev, relationship evidence passes cleanly
    const targetMap = new Map([
      ["tech:zod", collectRecordDomains({ links: { official_site: "https://zod.dev" } })],
    ]);
    const withMap = auditEvidenceTrust(rec, {
      today: "2026-12-16",
      targetDomainsById: targetMap,
    });
    expect(withMap).toEqual([]);
  });

  it("rejects duplicate evidence entries (ST-06) and future observed_at dates (ST-07)", () => {
    const rec = makeRecord({
      evidence: [
        {
          id: "ev-001",
          claim: "Official site documents core framework features.",
          source_url: "https://docs.example.dev/getting-started",
          source_type: "official_documentation",
          source_tier: "tier1_official_primary",
          scope: {},
          observed_at: "2026-12-15",
          verification: "verified_from_official_source",
          confidence: "high",
        },
        {
          id: "ev-002",
          claim: "Official site documents core framework features.",
          source_url: "https://docs.example.dev/getting-started/",
          source_type: "official_documentation",
          source_tier: "tier1_official_primary",
          scope: {},
          observed_at: "2027-01-15",
          verification: "verified_from_official_source",
          confidence: "high",
        },
      ],
    });
    const rules = auditEvidenceTrust(rec, { today: "2026-12-16" }).map((i) => i.rule);
    expect(rules).toContain("ST-06:duplicate_evidence_entry");
    expect(rules).toContain("ST-07:future_observed_at");
  });

  it("allows trust_center_url domains in Tier 1 and validates known_regrets URLs and dates", () => {
    const rec = makeRecord({
      operations: {
        trust_center_url: "https://security.vendor-trust.io/acme",
      },
      evidence: [
        {
          id: "ev-001",
          claim: "Trust center publishes SOC 2 Type II report scope.",
          source_url: "https://security.vendor-trust.io/acme",
          source_type: "official_documentation",
          source_tier: "tier1_official_primary",
          scope: {},
          observed_at: "2026-12-15",
          verification: "verified_from_official_source",
          confidence: "high",
        },
      ],
      known_regrets: [
        {
          summary: "Shortener link should fail ST-02.",
          source_url: "https://bit.ly/fake-issue",
          observed_at: "2027-02-01",
        },
      ],
    });
    const issues = auditEvidenceTrust(rec, { today: "2026-12-16" });
    const rules = issues.map((i) => i.rule);
    expect(rules).not.toContain("ST-04:third_party_mislabeled_tier1");
    expect(rules).toContain("ST-02:url_shortener");
    expect(rules).toContain("ST-07:future_observed_at");
  });
});
