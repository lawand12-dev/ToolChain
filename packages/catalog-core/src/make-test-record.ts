import type { CatalogRecord } from "./types.js";

let counter = 0;

export function makeTestRecord(overrides: Partial<CatalogRecord> = {}): CatalogRecord {
  counter += 1;
  const id = overrides.id ?? `developer-tool-example-${counter}`;
  const base: CatalogRecord = {
    schema_version: "1.0.0",
    id,
    kind: "developer_tool",
    name: `Example ${counter}`,
    summary: "A sufficiently long summary for testing purposes here.",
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
  return { ...base, ...overrides };
}
