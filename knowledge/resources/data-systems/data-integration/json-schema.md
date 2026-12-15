---
schema_version: "2.0.0"
id: "tech:json-schema"
record_revision: 3
kind: "library"
name: "json-schema"
aliases: []
summary: "JSON Schema validation and specifications."
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {npm_package: "json-schema", github_repo: "kriszyp/json-schema"}
links:
  official_site: null
  documentation: "https://github.com/kriszyp/json-schema/blob/HEAD/README.md"
  repository: "https://github.com/kriszyp/json-schema"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "(AFL-2.1 OR BSD-3-Clause)", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "(AFL-2.1 OR BSD-3-Clause) licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 0.4.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.4.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2012-07-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: JSON Schema validation and specifications."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept (AFL-2.1 OR BSD-3-Clause) terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "resource:json-schema-specification"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The json-schema package implements JSON Schema as defined by the JSON Schema specification."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: "tech:jsonschema"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "json-schema and jsonschema both validate JSON Schema documents; json-schema is JavaScript while jsonschema is Python."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: tech:ajv
    relation: works_with
    status: verified
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official kriszyp/json-schema LICENSE file states dual BSD 3-Clause or Academic Free License 2.1 terms for json-schema.", source_url: "https://raw.githubusercontent.com/kriszyp/json-schema/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official kriszyp/json-schema release v0.4.0 publishes json-schema version 0.4.0.", source_url: "https://github.com/kriszyp/json-schema/releases/tag/v0.4.0", source_tier: "tier1_official_primary", version_scope: "0.4.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official kriszyp/json-schema package.json at HEAD defines the json-schema package metadata.", source_url: "https://raw.githubusercontent.com/kriszyp/json-schema/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official kriszyp/json-schema repository hosts the json-schema source code."
    source_url: "https://github.com/kriszyp/json-schema"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Ajv documentation discusses JSON Schema draft schemas and their use with Ajv."
    source_url: "https://ajv.js.org/json-schema.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "json-schema"
  install_command: "npm install json-schema"
  module_formats: ["cjs"]
maintainer:
  name: kriszyp
  type: unknown
---

# json-schema

## Overview
JSON Schema validation and specifications.

## When to use
- You are working on a npm project and need: JSON Schema validation and specifications.

## When to avoid
- Your license policy cannot accept (AFL-2.1 OR BSD-3-Clause) terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install json-schema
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
- Latest stable recorded at creation: 0.4.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists json-schema version 0.4.0 under license (AFL-2.1 OR BSD-3-Clause) (accessed 2026-12-12). | registry.npmjs.org/json-schema | 2026-12-12 |
| `ev-002` | Demand evidence: 81,352,748 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/json-schema | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
