import { describe, expect, it } from "vitest";
import { validatePlaybook, validateResource } from "./validate";

const minimalValid = {
  schema_version: "1.0.0",
  id: "devtool-example",
  kind: "developer_tool",
  name: "Example",
  summary: "A sufficiently long summary for validation testing.",
  categories: ["testing-quality"],
  links: { official_site: "https://example.com" },
  evidence: [
    {
      id: "ev-example-001",
      claim: "Example exists.",
      source_url: "https://example.com",
      source_type: "official_documentation",
      scope: {},
      observed_at: "2026-11-30",
      verification: "verified_from_official_source",
      confidence: "high",
    },
  ],
  lifecycle: { status: "active", checked_at: "2026-11-30" },
  profile: {},
};

describe("validateResource", () => {
  it("accepts a minimal valid resource", () => {
    const r = validateResource(minimalValid);
    expect(r.valid).toBe(true);
    expect(r.errors).toEqual([]);
  });

  it("rejects missing required fields", () => {
    const r = validateResource({ schema_version: "1.0.0" });
    expect(r.valid).toBe(false);
    expect(r.errors.length).toBeGreaterThan(0);
  });

  it("rejects unknown kind", () => {
    const r = validateResource({ ...minimalValid, kind: "not_a_kind" });
    expect(r.valid).toBe(false);
  });

  it("rejects additionalProperties", () => {
    const r = validateResource({ ...minimalValid, bogus_field: true });
    expect(r.valid).toBe(false);
  });

  it("accepts api block", () => {
    const r = validateResource({ ...minimalValid, api: { authentication: ["none"] } });
    expect(r.valid).toBe(true);
  });
});

describe("validatePlaybook", () => {
  it("accepts a valid playbook manifest and rejects missing fields", () => {
    const ok = validatePlaybook({
      schema_version: "1.0.0",
      slug: "multi-tenant-rls",
      title: "Multi-Tenant Isolation with RLS",
      domain: "data-architecture",
      summary: "Prevent cross-tenant leaks in PostgreSQL using RLS and SET LOCAL.",
      symptoms: ["Cross-tenant row leaks"],
      pitfalls: [{ title: "BYPASSRLS", detail: "Table owners bypass RLS unless forced." }],
      recommended_patterns: ["Wrap queries in SET LOCAL transactions."],
      related_resource_ids: ["tech:postgresql"],
      verification_checklist: ["Verify non-owner runtime role."],
      sources: [{ label: "PostgreSQL Docs", url: "https://www.postgresql.org/docs/" }],
      last_reviewed_at: "2026-12-01",
    });
    expect(ok.valid).toBe(true);
    expect(validatePlaybook({ slug: "bad" }).valid).toBe(false);
  });
});
