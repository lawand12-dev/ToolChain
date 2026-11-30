---
schema_version: "1.0.0"
id: "<kind>-<slug>"
kind: "<kind>"
name: "<Display Name>"
aliases: ["<alias-1>"]
summary: "One sentence, 20-500 characters."
categories:
  - "<primary-category>"
  - "<additional-category-2>"
primary_category: "<primary-category>"
links:
  official_site: "https://..."
  documentation: "https://..."
evidence:
  - id: "ev-<slug>-001"
    claim: "Factual statement."
    source_url: "https://..."
    source_type: "official_documentation"
    scope: {}
    observed_at: "2026-11-30"
    verification: "verified_from_official_source"
    confidence: "high"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-<slug>-001"]
pricing:
  summary: null
  model: "unknown"
  source_url: null
  checked_at: null
  evidence_ids: []
  status: "unknown"
lifecycle:
  status: "active"
  checked_at: "2026-11-30"
profile:
  languages: []
  runtime: []
  platforms: []
  capabilities: []
  use_when: []
  avoid_when: []
  unknowns: []
  compatibility: []
  transports: []
  permissions: []
  setup_links: []
---
