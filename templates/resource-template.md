---
schema_version: "2.0.0"
id: "tech:replace-with-slug"
record_revision: 1
kind: "library"
name: "Resource Name"
aliases: []
summary: "One factual sentence stating what this resource is and what concrete engineering problem it solves."
primary_category: "data-systems"
subcategory: "orms-query-builders"
tags: ["open-source"]
maintainer:
  name: "Maintainer or Organization"
  type: "community"
  url: "https://example.org"
external_ids:
  github_repo: "owner/repo"
links:
  official_site: "https://example.org"
  documentation: "https://example.org/docs"
  repository: "https://github.com/owner/repo"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "verified"
  last_verified_at: "2026-12-01"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.0.0"
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "Concrete engineering scenario where this resource fits well."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "Concrete constraint where an alternative is more appropriate."
      evidence_ids: ["ev-001"]
  tradeoffs: []
relationships: []
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: null
evidence:
  - id: "ev-001"
    claim: "Primary source claim verified directly from official documentation or repository."
    source_url: "https://example.org/docs"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-01"
unknowns:
  - "List any unverified facts explicitly instead of guessing."
spec:
  package_ecosystem: "npm"
  package_name: "example-pkg"
  install_command: "npm install example-pkg"
  module_formats: ["esm"]
---

# Resource Name

## Overview
Describe what it is, what problem it solves, and its conceptual model in 2-4 factual sentences.

## When to use
- Concrete fit condition 1.

## When to avoid
- Concrete mismatch condition 1.

## Installation and setup
```bash
npm install example-pkg
```

## Configuration and usage
Provide one minimal, real configuration or code example.

## Limitations and trade-offs
- Key operational or architectural trade-off.

## Security and trust
- Execution model, required credentials/permissions, and advisory channel.

## Version notes
- Current stable release and major breaking changes if any.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Primary source claim | Official docs | 2026-12-01 |

**Unknowns:** List explicit gaps here.
