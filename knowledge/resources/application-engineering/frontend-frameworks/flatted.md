---
schema_version: "2.0.0"
id: "tech:flatted"
record_revision: 3
kind: "library"
name: "flatted"
aliases: []
summary: "A super light and fast circular JSON parser."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "flatted", github_repo: "WebReflection/flatted"}
links:
  official_site: null
  documentation: "https://github.com/WebReflection/flatted/blob/HEAD/README.md"
  repository: "https://github.com/WebReflection/flatted"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "ISC", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "ISC licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 3.6.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.6.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-04-26"},{"major":"1","status":"eol","released_at":"2018-09-18","snapshot_path":"knowledge/versions/tech-flatted/1.md","migration_url":"https://registry.npmjs.org/flatted"},{"major":"2","status":"unknown","released_at":"2018-10-22"},{"major":"3","status":"current","released_at":"2020-05-26"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A super light and fast circular JSON parser."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:json-stringify-safe"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both handle circular JSON structures; Flatted parses and stringifies circular data while json-stringify-safe makes JSON.stringify circular-safe."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Flatted ships TypeScript declarations, so TypeScript projects can consume it with typed imports."
    status: "conditional"
    evidence_ids: ["ev-004"]
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Flatted is a fast minimal circular JSON parser whose package.json ships a CommonJS main entry for Node.js alongside browser builds.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official WebReflection/flatted LICENSE file states ISC License terms for flatted.", source_url: "https://raw.githubusercontent.com/WebReflection/flatted/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official WebReflection/flatted release v3.6.1 publishes flatted version 3.6.1.", source_url: "https://github.com/WebReflection/flatted/releases/tag/v3.6.1", source_tier: "tier1_official_primary", version_scope: "3.6.1", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Flatted is a fast minimal circular JSON parser whose package.json ships a CommonJS main entry for Node.js alongside browser builds.", "source_url": "https://github.com/WebReflection/flatted", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official WebReflection/flatted package.json at HEAD defines the flatted package metadata.", source_url: "https://raw.githubusercontent.com/WebReflection/flatted/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official WebReflection/flatted repository hosts the flatted source code."
    source_url: "https://github.com/WebReflection/flatted"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official WebReflection/flatted releases page publishes the flatted release history."
    source_url: "https://github.com/WebReflection/flatted/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "flatted"
  install_command: "npm install flatted"
  module_formats: ["esm"]
maintainer:
  name: webreflection
  type: unknown
---

# flatted

## Overview
A super light and fast circular JSON parser.

## When to use
- You are working on a npm project and need: A super light and fast circular JSON parser.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install flatted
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
- Latest stable recorded at creation: 3.6.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists flatted version 3.6.1 under license ISC (accessed 2026-12-12). | registry.npmjs.org/flatted | 2026-12-12 |
| `ev-002` | Demand evidence: 227,286,473 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/flatted | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
