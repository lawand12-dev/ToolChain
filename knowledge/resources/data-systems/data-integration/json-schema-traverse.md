---
schema_version: "2.0.0"
id: "tech:json-schema-traverse"
record_revision: 3
kind: "library"
name: "json-schema-traverse"
aliases: []
summary: "Traverse JSON Schema passing each schema object to callback."
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {npm_package: "json-schema-traverse", github_repo: "epoberezkin/json-schema-traverse"}
links:
  official_site: null
  documentation: "https://github.com/epoberezkin/json-schema-traverse/blob/HEAD/README.md"
  repository: "https://github.com/epoberezkin/json-schema-traverse"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 1.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.0.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2017-06-04"}, {major: "1", status: "current", released_at: "2020-12-13"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Traverse JSON Schema passing each schema object to callback."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Json-schema-traverse traverses JSON Schema objects, with usage shown as require('json-schema-traverse') in Node.js.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:ajv", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "json-schema-traverse walks JSON Schema objects in JavaScript tooling, while Ajv validates data against JSON Schemas.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:json-schema", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "json-schema-traverse traverses documents written in the JSON Schema vocabulary used by JavaScript validators.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in epoberezkin/json-schema-traverse at HEAD contains the MIT License terms for json-schema-traverse.", source_url: "https://github.com/epoberezkin/json-schema-traverse/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "1.0.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official json-schema-traverse README describes the package as traversing JSON Schema, passing each schema object to a callback.", source_url: "https://github.com/epoberezkin/json-schema-traverse/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Json-schema-traverse traverses JSON Schema objects, with usage shown as require('json-schema-traverse') in Node.js.", "source_url": "https://github.com/epoberezkin/json-schema-traverse", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official package.json in epoberezkin/json-schema-traverse at HEAD declares main entry index.js for the json-schema-traverse package.", source_url: "https://github.com/epoberezkin/json-schema-traverse/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "1.0.0", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official epoberezkin/json-schema-traverse release v1.0.0 is published upstream for the json-schema-traverse package."
    source_url: "https://github.com/epoberezkin/json-schema-traverse/releases/tag/v1.0.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.0.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "json-schema-traverse"
  install_command: "npm install json-schema-traverse"
  module_formats: ["cjs"]
maintainer:
  name: esp
  type: unknown
---

# json-schema-traverse

## Overview
Traverse JSON Schema passing each schema object to callback.

## When to use
- You are working on a npm project and need: Traverse JSON Schema passing each schema object to callback.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install json-schema-traverse
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists json-schema-traverse version 1.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/json-schema-traverse | 2026-12-12 |
| `ev-002` | Demand evidence: 513,210,909 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/json-schema-traverse | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
