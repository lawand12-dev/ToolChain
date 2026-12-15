---
schema_version: "2.0.0"
id: "tech:json-stringify-safe"
record_revision: 3
kind: "library"
name: "json-stringify-safe"
aliases: []
summary: "Like JSON.stringify, but doesn't blow up on circular refs."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "json-stringify-safe", github_repo: "isaacs/json-stringify-safe"}
links:
  official_site: null
  documentation: "https://github.com/isaacs/json-stringify-safe/blob/HEAD/README.md"
  repository: "https://github.com/isaacs/json-stringify-safe"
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
  note: "Listed on the npm registry at version 5.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "5.0.1", lts: null, tracked_majors: [{major: "2", status: "unknown", released_at: "2013-02-19"}, {major: "3", status: "unknown", released_at: "2013-02-19"}, {major: "4", status: "unknown", released_at: "2013-03-13"}, {major: "5", status: "current", released_at: "2013-08-02"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Like JSON.stringify, but doesn't blow up on circular refs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:flatted"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "json-stringify-safe and Flatted both handle circular JSON structures; json-stringify-safe patches JSON.stringify while Flatted provides parse and stringify."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "json-stringify-safe provides circular-safe JSON.stringify for Node.js applications."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: tech:inngest
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official isaacs/json-stringify-safe LICENSE file states ISC License terms for json-stringify-safe.", source_url: "https://raw.githubusercontent.com/isaacs/json-stringify-safe/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official isaacs/json-stringify-safe release v5.0.1 publishes json-stringify-safe version 5.0.1.", source_url: "https://github.com/isaacs/json-stringify-safe/releases/tag/v5.0.1", source_tier: "tier1_official_primary", version_scope: "5.0.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official isaacs/json-stringify-safe package.json at HEAD defines the json-stringify-safe package metadata.", source_url: "https://raw.githubusercontent.com/isaacs/json-stringify-safe/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official isaacs/json-stringify-safe repository hosts the json-stringify-safe source code."
    source_url: "https://github.com/isaacs/json-stringify-safe"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official isaacs/json-stringify-safe README describes it as like JSON.stringify, but it does not throw on circular references."
    source_url: "https://raw.githubusercontent.com/isaacs/json-stringify-safe/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "json-stringify-safe"
  install_command: "npm install json-stringify-safe"
  module_formats: ["cjs"]
maintainer:
  name: isaacs
  type: unknown
---

# json-stringify-safe

## Overview
Like JSON.stringify, but doesn't blow up on circular refs.

## When to use
- You are working on a npm project and need: Like JSON.stringify, but doesn't blow up on circular refs.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install json-stringify-safe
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
- Latest stable recorded at creation: 5.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists json-stringify-safe version 5.0.1 under license ISC (accessed 2026-12-12). | registry.npmjs.org/json-stringify-safe | 2026-12-12 |
| `ev-002` | Demand evidence: 56,976,597 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/json-stringify-safe | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
