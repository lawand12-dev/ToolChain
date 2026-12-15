---
schema_version: "2.0.0"
id: "tech:apidevtools-json-schema-ref-parser"
record_revision: 3
kind: "library"
name: "@apidevtools/json-schema-ref-parser"
aliases: []
summary: "Parse, Resolve, and Dereference JSON Schema $ref pointers."
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {npm_package: "@apidevtools/json-schema-ref-parser", github_repo: "APIDevTools/json-schema-ref-parser"}
links:
  official_site: "https://apidevtools.com/json-schema-ref-parser/"
  documentation: "https://apidevtools.com/json-schema-ref-parser/docs/"
  repository: "https://github.com/APIDevTools/json-schema-ref-parser"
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
  note: "Listed on the npm registry at version 16.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "16.1.1", lts: null, tracked_majors: [{"major": "16", "status": "current", "released_at": "2026-08-14"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Parse, Resolve, and Dereference JSON Schema $ref pointers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "resource:json-schema-specification", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The repository describes parsing, resolving and dereferencing JSON Schema $ref pointers, which operates on documents defined by the JSON Schema specification.", "status": "verified", "evidence_ids": ["ev-004"]}
  - target_id: tech:js-yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "@apidevtools/json-schema-ref-parser is a Node.js library for parsing and resolving JSON Schema references."
    status: "verified"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official json-schema-ref-parser LICENSE file states MIT License terms for the package.", source_url: "https://raw.githubusercontent.com/APIDevTools/json-schema-ref-parser/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official APIDevTools/json-schema-ref-parser release v16.1.1 confirms @apidevtools/json-schema-ref-parser version 16.1.1.", source_url: "https://github.com/APIDevTools/json-schema-ref-parser/releases/tag/v16.1.1", source_tier: "tier1_official_primary", version_scope: "16.1.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official APIDevTools/json-schema-ref-parser releases page publishes the 16.x release history used for tracked majors.", source_url: "https://github.com/APIDevTools/json-schema-ref-parser/releases", source_tier: "tier1_official_primary", version_scope: "16.x", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "integrates_with tie to resource:json-schema-specification documented: The repository describes parsing, resolving and dereferencing JSON Schema $ref pointers, which operates on documents defined by the JSON Schema specification.", "source_url": "https://github.com/APIDevTools/json-schema-ref-parser", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official @apidevtools/json-schema-ref-parser package.json at HEAD declares the @apidevtools/json-schema-ref-parser package.", source_url: "https://raw.githubusercontent.com/APIDevTools/json-schema-ref-parser/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official APIDevTools/json-schema-ref-parser repository publishes the JSON Schema $Ref Parser source code."
    source_url: "https://github.com/APIDevTools/json-schema-ref-parser"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official @apidevtools/json-schema-ref-parser package.json at HEAD lists js-yaml among its dependencies."
    source_url: "https://raw.githubusercontent.com/APIDevTools/json-schema-ref-parser/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Node.js repository describes Node.js as a cross-platform JavaScript runtime built on V8 and libuv."
    source_url: "https://github.com/nodejs/node"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@apidevtools/json-schema-ref-parser"
  install_command: "npm install @apidevtools/json-schema-ref-parser"
  module_formats: ["esm"]
maintainer:
  name: jonluca
  type: unknown
---

# @apidevtools/json-schema-ref-parser

## Overview
Parse, Resolve, and Dereference JSON Schema $ref pointers.

## When to use
- You are working on a npm project and need: Parse, Resolve, and Dereference JSON Schema $ref pointers.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @apidevtools/json-schema-ref-parser
```

## Configuration and usage
See the upstream documentation at https://apidevtools.com/json-schema-ref-parser/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 16.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @apidevtools/json-schema-ref-parser version 16.1.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@apidevtools%2fjson-schema-ref-parser | 2026-12-12 |
| `ev-002` | Demand evidence: 31,911,496 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@apidevtools/json-schema-ref-parser | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
