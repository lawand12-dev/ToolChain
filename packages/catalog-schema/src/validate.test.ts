import { describe, expect, it } from "vitest";
import { validateResource } from "./validate";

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
